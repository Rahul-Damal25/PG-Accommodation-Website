import { useContext } from "react";
import { myContext } from "../../Store/Store";
import { Table } from "react-bootstrap";
import "./payment.css";

function Payment() {
  const { payments } = useContext(myContext);

  return (
    <div className="payment-container">
      <div className="payment-heading">
        <h1>Payment Management</h1>
        <p>Manage tenant rent and payment records.</p>
      </div>

      <div className="payment-list">
        <div className="payment-header">
          <h2>Payment History ({payments.length})</h2>
        </div>

        <div className="payment-table-wrapper">
          <Table className="payment-table">
            <thead>
              <tr>
                <th>Tenant Name</th>
                <th>Room No.</th>
                <th>Payment Month</th>
                <th>Payment Date</th>
                <th>Monthly Rent</th>
                <th>Amount Paid</th>
                <th>Payment Method</th>
                <th>Transaction ID</th>
              </tr>
            </thead>

            <tbody>
              {payments.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center">
                    No payments found
                  </td>
                </tr>
              ) : (
                payments.map((item) => (
                  <tr key={item.id}>
                    <td>{item.tenantName}</td>
                    <td>{item.roomNumber || "N/A"}</td>
                    <td>{item.paymentMonth}</td>
                    <td>{item.paymentDate}</td>
                    <td>₹{item.monthlyRent}</td>
                    <td className="paid-amount">
                      ₹{item.amountPaid}
                    </td>
                    <td>{item.paymentMethod}</td>
                    <td>{item.transactionId || "N/A"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>

        <div className="payment-footer">
          Showing {payments.length} payments
        </div>
      </div>
    </div>
  );
}

export default Payment;