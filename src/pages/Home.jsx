import { TiThMenu } from "react-icons/ti";
import { FiBell, FiChevronDown } from "react-icons/fi";
import { FaBed, FaRupeeSign } from "react-icons/fa";
import { BsFillPeopleFill } from "react-icons/bs";
import { FiCalendar } from "react-icons/fi";
import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { FiUserPlus, FiCreditCard, FiFileText } from "react-icons/fi";
import { FiCamera } from "react-icons/fi";
import Form from "react-bootstrap/Form";

import "./Home.css";
import { Col, Row } from "react-bootstrap";

function Home() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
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

            <div className="action-card record-payment">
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

    <Form className="tenant-form">

      {/* Personal Information */}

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
              placeholder="Enter mobile number"
              required
            />
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Email Address</Form.Label>
            <Form.Control
              type="email"
              name="email"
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

            <Form.Select name="gender">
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

            <Form.Select name="occupation" required>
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
          placeholder="Enter permanent address"
          required
        />
      </Form.Group>

      {/* Room Details */}

      <h3>Room Details</h3>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Room Number</Form.Label>

            <Form.Select name="roomNumber" required>
              <option value="">Select Room</option>
              <option value="101">Room 101</option>
              <option value="102">Room 102</option>
              <option value="103">Room 103</option>
            </Form.Select>

          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Bed Number</Form.Label>

            <Form.Select name="bedNumber" required>
              <option value="">Select Bed</option>
              <option value="1">Bed 1</option>
              <option value="2">Bed 2</option>
              <option value="3">Bed 3</option>
            </Form.Select>

          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Joining Date</Form.Label>

            <Form.Control
              type="date"
              name="joiningDate"
              required
            />
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>

            <Form.Select name="status">
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </Form.Select>

          </Form.Group>
        </Col>
      </Row>

      {/* Payment Details */}

      <h3>Payment Details</h3>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Monthly Rent (₹)</Form.Label>

            <Form.Control
              type="number"
              name="monthlyRent"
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

        <Button
          type="submit"
          className="submit-btn"
        >
          + Add Tenant
        </Button>

      </div>

    </Form>

  </Modal.Body>
</Modal>
    </>
  );
}
export default Home;
