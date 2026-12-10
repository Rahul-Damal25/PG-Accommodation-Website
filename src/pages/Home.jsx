import { TiThMenu } from "react-icons/ti";
import { FiBell, FiChevronDown } from "react-icons/fi";
import { FaBed, FaRupeeSign } from "react-icons/fa";
import { BsFillPeopleFill } from "react-icons/bs";
import { FiCalendar } from "react-icons/fi";
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { FiUserPlus, FiCreditCard, FiFileText } from "react-icons/fi";


import "./Home.css";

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

        <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body></Modal.Body>
     
      </Modal>
    </>
  );
}
export default Home;
