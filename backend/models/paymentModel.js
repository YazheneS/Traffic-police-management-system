const db = require("../config/db");

const addPayment = (payment, callback) => {
  db.getConnection((connectionError, connection) => {
    if (connectionError) {
      return callback(connectionError);
    }

    connection.beginTransaction((transactionError) => {
      if (transactionError) {
        connection.release();
        return callback(transactionError);
      }

      const paymentDate = payment.payment_date || new Date();
      const insertSql =
        "INSERT INTO payment (challan_id, amount, payment_date, payment_method) VALUES (?, ?, ?, ?)";

      connection.query(
        insertSql,
        [
          payment.challan_id,
          payment.amount,
          paymentDate,
          payment.payment_method,
        ],
        (insertError, insertResult) => {
          if (insertError) {
            return connection.rollback(() => {
              connection.release();
              callback(insertError);
            });
          }

          const updateSql =
            "UPDATE challan SET status = 'Paid' WHERE challan_id = ?";

          connection.query(
            updateSql,
            [payment.challan_id],
            (updateError, updateResult) => {
              if (updateError) {
                return connection.rollback(() => {
                  connection.release();
                  callback(updateError);
                });
              }

              if (updateResult.affectedRows === 0) {
                return connection.rollback(() => {
                  connection.release();
                  callback(new Error("Challan not found"));
                });
              }

              connection.commit((commitError) => {
                if (commitError) {
                  return connection.rollback(() => {
                    connection.release();
                    callback(commitError);
                  });
                }

                connection.release();
                callback(null, insertResult);
              });
            },
          );
        },
      );
    });
  });
};

const getPayments = (callback) => {
  const sql = `
    SELECT p.payment_id, p.challan_id, p.amount, p.payment_date, p.payment_method, c.status
    FROM payment p
    LEFT JOIN challan c ON c.challan_id = p.challan_id
    ORDER BY p.payment_id DESC
  `;
  db.query(sql, callback);
};

const getDashboardSummary = (callback) => {
  const sql = `
    SELECT
      (SELECT COUNT(*) FROM challan) AS total_challans,
      (SELECT IFNULL(SUM(amount), 0) FROM payment) AS total_fines_collected,
      (SELECT COUNT(*) FROM challan WHERE status <> 'Paid' OR status IS NULL) AS unpaid_challans
  `;
  db.query(sql, callback);
};

module.exports = { addPayment, getPayments, getDashboardSummary };
