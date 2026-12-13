import "./Tanent.css";
import { RiMenu4Fill } from "react-icons/ri";
import { FiBell, FiChevronDown } from "react-icons/fi";
import { Table } from "react-bootstrap";

function Tenents() {
  const tenents = [
    {
      id: 1,
      name: "Rahul Patil",
      email: "rahul@gmail.com",
      phone: "9876543210",
      roomNumber: "101",
      joiningDate: "2026-12-01",
      monthlyRent: 5000,
      status: "Active",
    },
  ];
  return (
    <>
      <div className="navbar">
        <div className="navbar-left">
          <RiMenu4Fill className="menu-icon" />
          <h2>Dashboard</h2>
        </div>

        <div className="navbar-right">
          <div className="notification">
            <FiBell />
            <span className="notification-dot"></span>
          </div>

          <div className="admin-info">
            <div className="admin-avatar">A</div>
          </div>
        </div>
      </div>

      <div className="tenants-container">
        <div className="tenants-heading">
          <h1>Tenent Management</h1>
          <p>View all registred tenants in your PG</p>
        </div>

        <div className="tenants-list">
          <div className="tenants-header">
            <div>
              <h2>All tenants</h2>
              <p>{tenents.length}</p>
            </div>

            <div className="tenant-search">
              <input type="text" placeholder="search tenants..." />
            </div>
          </div>

          <div className="tenant-table-wrapper">
            <Table className="tenant-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone Number</th>
                  <th>Room No</th>
                  <th>Joining Date</th>
                  <th>Monthely Rate</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {tenents.map((item) => {
                  return (
                    <tr key={item.id}>
                      <td>
                        <div className="tenant-profile">
                          <div className="tenant-avatar">
                            {item.name.charAt(0)}
                          </div>
                          <span>{item.name}</span>
                        </div>
                      </td>

                      <td>{item.email}</td>
                      <td>{item.phone}</td>
                      <td>{item.roomNumber}</td>
                      <td>{item.joiningDate}</td>
                      <td>{item.monthlyRent}</td>

                      <td>
                        <span
                          className={`tenant-status ${item.status.toLowerCase()}`}
                        >
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </div>

          <div className="tenants-footer">
            showing {tenents.length} tenants
          </div>
        </div>
      </div>
    </>
  );
}
export default Tenents;
