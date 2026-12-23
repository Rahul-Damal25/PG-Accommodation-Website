import { useContext, useState } from "react";
import { myContext } from "../../Store/Store";
import { Table } from "react-bootstrap";
import { FiDollarSign, FiClock, FiCheckCircle, FiUsers } from "react-icons/fi";
import "./payment.css";
import { Modal, Button } from "react-bootstrap";
import { FiEye, FiEdit, FiTrash2 } from "react-icons/fi";

function Payment() {
  const { payments, tenents } = useContext(myContext);

  const today = new Date();

  const [selectedMonth, setSelectedMonth] = useState(
    `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`,
  );

  const monthlyPayments = payments.filter(
    (item) => item.paymentMonth === selectedMonth,
  );

  const tenantPaymentSummary = tenents
    .filter((tenant) => tenant.status === "Active")
    .map((tenant) => {
      const totalPaid = monthlyPayments
        .filter((item) => String(item.tenantId) === String(tenant.id))
        .reduce((sum, item) => sum + Number(item.amountPaid), 0);

      const rent = Number(tenant.monthlyRent);

      const pendingAmount = Math.max(rent - totalPaid, 0);

      let status;

      if (totalPaid >= rent) {
        status = "Paid";
      } else if (totalPaid > 0) {
        status = "Partial";
      } else {
        status = "Pending";
      }

      return {
        ...tenant,
        totalPaid,
        pendingAmount,
        paymentStatus: status,
      };
    });

  const totalCollection = monthlyPayments.reduce(
    (sum, item) => sum + Number(item.amountPaid),
    0,
  );

  const totalPending = tenantPaymentSummary.reduce(
    (sum, item) => sum + item.pendingAmount,
    0,
  );

  const paidTenants = tenantPaymentSummary.filter(
    (item) => item.paymentStatus === "Paid",
  ).length;

  const pendingTenants = tenantPaymentSummary.filter(
    (item) => item.paymentStatus !== "Paid",
  ).length;

  const [showview, setShowView] = useState(false);
  const [viewData, setViewData] = useState(null);

  function handleView(item) {
    setViewData(item);
    setShowView(true);
  }

  return (
    <div className="payment-container">
      <div className="payment-heading">
        <div>
          <h1>Payment Management</h1>
          <p>Manage tenant rent and payment records.</p>
        </div>

        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="payment-month-filter"
          required
        />
      </div>

      <div className="payment-summary">
        <div className="summary-card collection">
          <div className="summary-icon collection-icon">
            <FiDollarSign />
          </div>

          <div>
            <p>Total Collection</p>
            <h2>₹{totalCollection.toLocaleString("en-IN")}</h2>
          </div>
        </div>

        <div className="summary-card pending">
          <div className="summary-icon pending-icon">
            <FiClock />
          </div>

          <div>
            <p>Pending Amount</p>
            <h2>₹{totalPending.toLocaleString("en-IN")}</h2>
          </div>
        </div>

        <div className="summary-card paid-tenants">
          <div className="summary-icon paid-icon">
            <FiCheckCircle />
          </div>

          <div>
            <p>Paid Tenants</p>
            <h2>{paidTenants}</h2>
          </div>
        </div>

        <div className="summary-card pending-tenants">
          <div className="summary-icon tenants-icon">
            <FiUsers />
          </div>

          <div>
            <p>Pending Tenants</p>
            <h2>{pendingTenants}</h2>
          </div>
        </div>
      </div>

      <div className="payment-list rent-status-list">
        <div className="payment-header">
          <h2>Monthly Rent Status</h2>
          <p>Track monthly rent payments of active tenants.</p>
        </div>

        <div className="payment-table-wrapper">
          <Table className="payment-table">
            <thead>
              <tr>
                <th>Tenant Name</th>
                <th>Monthly Rent</th>
                <th>Amount Paid</th>
                <th>Pending Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {tenantPaymentSummary.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center">
                    No active tenants found
                  </td>
                </tr>
              ) : (
                tenantPaymentSummary.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="rent-tenant-profile">
                        <div className="rent-tenant-avatar">
                          {item.name?.charAt(0).toUpperCase()}
                        </div>

                        <span>{item.name}</span>
                      </div>
                    </td>

                    <td>₹{item.monthlyRent}</td>

                    <td className="paid-amount">₹{item.totalPaid}</td>

                    <td className="due-amount">₹{item.pendingAmount}</td>

                    <td>
                      <span
                        className={`rent-status ${item.paymentStatus.toLowerCase()}`}
                      >
                        {item.paymentStatus}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>

        <div className="payment-footer">
          Showing {tenantPaymentSummary.length} active tenants
        </div>
      </div>

      <div className="payment-list">
        <div className="payment-header">
          <h2>Payment History ({monthlyPayments.length})</h2>
          <p>View recorded payment transactions.</p>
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
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {monthlyPayments.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center">
                    No payments found for this month
                  </td>
                </tr>
              ) : (
                monthlyPayments.map((item) => (
                  <tr key={item.id}>
                    <td>{item.tenantName}</td>

                    <td>{item.roomNumber || "N/A"}</td>

                    <td>{item.paymentMonth}</td>

                    <td>{item.paymentDate}</td>

                    <td>₹{item.monthlyRent}</td>

                    <td className="paid-amount">₹{item.amountPaid}</td>

                    <td>
                      <span className="payment-method">
                        {item.paymentMethod}
                      </span>
                    </td>

                    <td>{item.transactionId || "N/A"}</td>

                    <td>
                      <div className="payment-actions">
                        <button
                          className="view-btn"
                          title="View Payment"
                          onClick={() => handleView(item)}
                        >
                          <FiEye />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>

        <div className="payment-footer">
          Showing {monthlyPayments.length} payments
        </div>
      </div>
      <Modal
        show={showview}
        onHide={() => setShowView(false)}
        centered
        size="lg"
        className="payment-view-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>Payment Details</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {viewData && (
            <>
              <div className="payment-view-amount">
                <p>Amount Paid</p>
                <h1>₹{viewData.amountPaid}</h1>
              </div>

              <div className="payment-view-grid">
                <div>
                  <label>Tenant Name</label>
                  <p>{viewData.tenantName}</p>
                </div>

                <div>
                  <label>Room Number</label>
                  <p>{viewData.roomNumber || "N/A"}</p>
                </div>

                <div>
                  <label>Monthly Rent</label>
                  <p>₹{viewData.monthlyRent}</p>
                </div>

                <div>
                  <label>Payment Month</label>
                  <p>{viewData.paymentMonth}</p>
                </div>

                <div>
                  <label>Payment Date</label>
                  <p>{viewData.paymentDate}</p>
                </div>

                <div>
                  <label>Payment Method</label>
                  <p>{viewData.paymentMethod}</p>
                </div>

                <div>
                  <label>Transaction ID</label>
                  <p>{viewData.transactionId || "N/A"}</p>
                </div>

                <div>
                  <label>Remarks</label>
                  <p>{viewData.remarks || "No remarks"}</p>
                </div>
              </div>
            </>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button onClick={() => setShowView(false)}>Close</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Payment;
