import { TiThMenu } from "react-icons/ti";
import { FiBell, FiChevronDown } from "react-icons/fi";
import { FaBed, FaRupeeSign } from "react-icons/fa";
import { BsFillPeopleFill } from "react-icons/bs";
import { FiCalendar } from "react-icons/fi";
import { useContext, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { FiUserPlus, FiCreditCard, FiFileText } from "react-icons/fi";
import { FiCamera } from "react-icons/fi";
import Form from "react-bootstrap/Form";
import "./Home.css";
import { Col, Row } from "react-bootstrap";
import { myContext } from "../../Store/Store";
import { toast } from "react-toastify";

function Home() {
  const { addTenents, tenents, addPayment } = useContext(myContext);

  const initialData = {
    image: "",
    name: "",
    email: "",
    phone: "",
    gender: "",
    occupation: "",
    address: "",
    emergencyContact: "",
    joiningDate: "",
    monthlyRent: "",
    securityDeposit: "",
    status: "Active",
  };

  const [formData, setFormData] = useState(initialData);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const success = await addTenents({
      ...formData,
      monthlyRent: Number(formData.monthlyRent),
      securityDeposit: Number(formData.securityDeposit),
    });

    if (success) {
      toast.success("Added successfully..");

      setFormData(initialData);
      handleClose();
    } else {
      toast.error("failed to added...");
    }
  }

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [showPayment, setShowPayment] = useState(false);

  const initialpaymentData = {
    tenantId: "",
    tenantName: "",
    roomNumber: "",
    monthlyRent: "",
    paymentMonth: "",
    paymentDate: "",
    amountPaid: "",
    paymentMethod: "",
    transactionId: "",
    remarks: "",
  };

  const [paymentData, setPaymentData] = useState(initialpaymentData);

  function handleSelect(e) {
    const id = e.target.value;

    const selectedTenent = tenents.find((item) => String(item.id) === id);

    setPaymentData((prev) => ({
      ...prev,
      tenantId: selectedTenent?.id ?? "",
      tenantName: selectedTenent?.name ?? "",
      roomNumber: selectedTenent?.roomNumber ?? "",
      monthlyRent: selectedTenent?.monthlyRent ?? "",
    }));
  }

  function handlePaymentChange(e) {
    const { name, value } = e.target;

    setPaymentData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handlePaymentSubmit(e) {
    e.preventDefault();

    const success = await addPayment({
      ...paymentData,
      monthlyRent: Number(paymentData.monthlyRent),
      amountPaid: Number(paymentData.amountPaid),
    });
    if (success) {
      toast.success("Payment recorded Successfully");
      setPaymentData(initialpaymentData);
      setShowPayment(false);
    } else {
      toast.error("Failed to record payment");
    }
  }
  console.log(paymentData);
  return (
    <>
      <section className="home-container">
        <div className="navbar">
          <div className="navbar-left">
            <TiThMenu className="menu-icon" />
            <h2>Dashboard</h2>
          </div>

          <div className="navbar-right">
            <div className="notification">
              <FiBell />
              <span className="notification-dot"></span>
            </div>

            <div className="admin-info">
              <div className="admin-avatar">A</div>
              <span>Admin</span>
              <FiChevronDown />
            </div>
          </div>
        </div>

        <section className="welcome">
          <div className="welcome-text">
            <h2>Welcome Back, Admin 👋</h2>
            <p>Here's what's happening at your PG today.</p>
          </div>

          <div className="date-box">
            <FiCalendar />
            <span>Jan 1, 2025 – Jan 31, 2025</span>
            <FiChevronDown />
          </div>
        </section>

        <section className="boxes">
          <div className="dashboard-card total-rooms">
            <div className="card-icon">
              <FaBed />
            </div>

            <div className="card-info">
              <span>Total Rooms</span>
              <h2>24</h2>
            </div>
          </div>

          <div className="dashboard-card occupied-rooms">
            <div className="card-icon">
              <BsFillPeopleFill />
            </div>

            <div className="card-info">
              <span>Occupied Rooms</span>
              <h2>18</h2>
            </div>
          </div>

          <div className="dashboard-card available-rooms">
            <div className="card-icon">
              <FaBed />
            </div>

            <div className="card-info">
              <span>Available Rooms</span>
              <h2>6</h2>
            </div>
          </div>

          <div className="dashboard-card monthly-revenue">
            <div className="card-icon">
              <FaRupeeSign />
            </div>

            <div className="card-info">
              <span>Monthly Revenue</span>
              <h2>₹1,80,000</h2>
            </div>
          </div>
        </section>

        <section className="actions">
          <h2>Quick Actions</h2>

          <div className="action-boxes">
            <div className="action-card add-tenant" onClick={handleShow}>
              <FiUserPlus />
              <span>Add Tenant</span>
            </div>

            <div
              className="action-card record-payment"
              onClick={() => setShowPayment(true)}
            >
              <FiCreditCard />
              <span>Record Payment</span>
            </div>

            <div className="action-card generate-report">
              <FiFileText />
              <span>Generate Report</span>
            </div>
          </div>
        </section>
      </section>

      <Modal
        show={show}
        onHide={handleClose}
        size="lg"
        centered
        scrollable
        className="tenant-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>Add New Tenant</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form onSubmit={handleSubmit} className="tenant-form">
            <h3>Personal Information</h3>

            <div className="photo-upload">
              <label htmlFor="tenantPhoto" className="photo-circle">
                <FiCamera />
              </label>

              <input type="file" id="tenantPhoto" accept="image/*" hidden />

              <p>Upload Tenant Photo</p>
            </div>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Mobile Number</Form.Label>
                  <Form.Control
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter mobile number"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Emergency Contact</Form.Label>
                  <Form.Control
                    type="tel"
                    name="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={handleChange}
                    placeholder="Enter emergency number"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Gender</Form.Label>

                  <Form.Select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Occupation</Form.Label>

                  <Form.Select
                    name="occupation"
                    required
                    value={formData.occupation}
                    onChange={handleChange}
                  >
                    <option value="">Select Occupation</option>
                    <option value="Student">Student</option>
                    <option value="Working">Working Professional</option>
                    <option value="Other">Other</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Permanent Address</Form.Label>

              <Form.Control
                as="textarea"
                rows={3}
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter permanent address"
                required
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Joining Date</Form.Label>

                  <Form.Control
                    type="date"
                    name="joiningDate"
                    value={formData.joiningDate}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Status</Form.Label>

                  <Form.Select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <h3>Payment Details</h3>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Monthly Rent (₹)</Form.Label>

                  <Form.Control
                    type="number"
                    name="monthlyRent"
                    value={formData.monthlyRent}
                    onChange={handleChange}
                    placeholder="Enter monthly rent"
                    min="0"
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Security Deposit (₹)</Form.Label>

                  <Form.Control
                    type="number"
                    name="securityDeposit"
                    value={formData.securityDeposit}
                    onChange={handleChange}
                    placeholder="Enter deposit amount"
                    min="0"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            {/* Form Buttons */}

            <div className="form-buttons">
              <Button
                type="button"
                className="cancel-btn"
                onClick={handleClose}
              >
                Cancel
              </Button>

              <Button type="submit" className="submit-btn">
                + Add Tenant
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* record model */}
      <Modal
        show={showPayment}
        onHide={() => setShowPayment(false)}
        centered
        size="lg"
        className="tenant-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>Record Payment</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form className="tenant-form" onSubmit={handlePaymentSubmit}>
            <h3>Tenant Information</h3>

            <Form.Group className="mb-3">
              <Form.Label>Select Tenant</Form.Label>

              <Form.Select
                name="tenantId"
                value={paymentData.tenantId}
                onChange={handleSelect}
                required
              >
                <option value="">Select Tenant</option>

                {tenents.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Room Number</Form.Label>
                  <Form.Control value={paymentData.roomNumber} readOnly />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Monthly Rent</Form.Label>
                  <Form.Control value={paymentData.monthlyRent} readOnly />
                </Form.Group>
              </Col>
            </Row>

            <h3>Payment Information</h3>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Payment Month</Form.Label>
                  <Form.Control
                    type="month"
                    name="paymentMonth"
                    value={paymentData.paymentMonth}
                    onChange={handlePaymentChange}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Payment Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="paymentDate"
                    value={paymentData.paymentDate}
                    onChange={handlePaymentChange}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Amount Paid</Form.Label>
                  <Form.Control
                    type="number"
                    name="amountPaid"
                    placeholder="Enter amount"
                    value={paymentData.amountPaid}
                    onChange={handlePaymentChange}
                    min="1"
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Payment Method</Form.Label>

                  <Form.Select
                    name="paymentMethod"
                    required
                    value={paymentData.paymentMethod}
                    onChange={handlePaymentChange}
                  >
                    <option value="">Select Method</option>
                    <option value="Cash">Cash</option>
                    <option value="UPI">UPI</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Card">Card</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Transaction ID (Optional)</Form.Label>
              <Form.Control
                name="transactionId"
                value={paymentData.transactionId}
                onChange={handlePaymentChange}
                placeholder="Enter transaction ID"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Remarks (Optional)</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="remarks"
                placeholder="Enter remarks..."
                value={paymentData.remarks}
                onChange={handlePaymentChange}
              />
            </Form.Group>

            <div className="form-buttons">
              <Button
                type="button"
                className="cancel-btn"
                onClick={() => setShowPayment(false)}
              >
                Cancel
              </Button>

              <Button type="submit" className="submit-btn">
                Record Payment
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
}
export default Home;
