import "./Tanent.css";
import { RiMenu4Fill } from "react-icons/ri";
import { FiBell, FiChevronDown } from "react-icons/fi";
import { Form, Table } from "react-bootstrap";
import { useContext, useState } from "react";
import { myContext } from "../../Store/Store";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { toast } from "react-toastify";
import { Modal } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { FiEye } from "react-icons/fi";

function Tenents() {
  const { tenents, deleteData, edit } = useContext(myContext);

  const [editData, setEditData] = useState({});
  const [showEdit, setShowEdit] = useState(false);

  const handleClose = () => setShowEdit(false);
  const handleShow = () => setShowEdit(true);

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("All");

  const [currentpage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  function handleEdit(item) {
    setEditData(item);
    setShowEdit(true);
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setEditData({
      ...editData,
      [name]: value,
    });
  }

  async function handleUpdate(e) {
    e.preventDefault();

    const success = await edit(editData.id, editData);

    if (success) {
      toast.success("tenent updated successfully");
      setShowEdit(false);
    } else {
      toast.error("failed to update ");
    }
  }

  const filterTenents = tenents.filter((item) => {
    const matchSearch =
      (item.name ?? "").toLowerCase().includes(search.toLowerCase()) ||
      (item.email ?? "").toLowerCase().includes(search.toLowerCase()) ||
      String(item.phone ?? "").includes(search);

    const matchStatus = status === "All" || item.status === status;

    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(filterTenents.length / itemsPerPage);

  const page = Math.min(currentpage, Math.max(1, totalPages));

  const lastIndex = page * itemsPerPage;

  const firstIndex = lastIndex - itemsPerPage;

  const currentTenants = filterTenents.slice(firstIndex, lastIndex);

  const [showDelete, setShowDelete] = useState(false);
  const [selectedTenant, setselectedTenant] = useState(null);

  const [showview, setShowView] = useState(false);
  const [viewdata, setViewData] = useState(null);

  function handleView(item) {
    setViewData(item);
    setShowView(true);
  }

  function handleDelete(item) {
    setselectedTenant(item);
    setShowDelete(true);
  }

  async function confirmDelete() {
    if (!selectedTenant) return;

    const success = await deleteData(selectedTenant.id);

    if (success) {
      toast.success("Tenent deleted successfully");
      setShowDelete(false);
      setselectedTenant(null);
    } else {
      toast.error("Failed to delete tenent");
    }
  }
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

            <div className="tenant-filters">
              <div className="tenant-search">
                <input
                  type="text"
                  placeholder="search tenants..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                />
              </div>
              <select
                className="status-filter"
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="All"> All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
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
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filterTenents.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: "center" }}>
                      No tenents Found
                    </td>
                  </tr>
                ) : (
                  currentTenants.map((item) => {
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
                        <td>
                          <div className="tenant-actions">
                           

                            <button
                              className="edit-btn"
                              onClick={() => handleEdit(item)}
                            >
                              <FiEdit />
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => handleDelete(item)}
                            >
                              <FiTrash2 />
                            </button>
                             <button
                              className="view-btn"
                              onClick={() => handleView(item)}
                              title="View Tenant"
                            >
                              <FiEye />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </Table>
          </div>

          <div className="tenants-footer">
            <span>
              Showing {filterTenents.length === 0 ? 0 : firstIndex + 1}
              {" - "}
              {Math.min(lastIndex, filterTenents.length)}
              {" of "}
              {filterTenents.length} tenants
            </span>

            <div className="pagination-buttons">
              <button
                disabled={page === 1}
                onClick={() => setCurrentPage(page - 1)}
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  className={page === index + 1 ? "active" : ""}
                  onClick={() => setCurrentPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}

              <button
                disabled={page >= totalPages}
                onClick={() => setCurrentPage(page + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      <Modal
        show={showEdit}
        onHide={handleClose}
        centered
        size="lg"
        className="tenant-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>Edit Tenant</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form onSubmit={handleUpdate} className="tenant-form">
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={editData.name ?? ""}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={editData.email ?? ""}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                type="tel"
                name="phone"
                value={editData.phone ?? ""}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Room Number</Form.Label>
              <Form.Control
                type="text"
                name="roomNumber"
                value={editData.roomNumber ?? ""}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Joining Date</Form.Label>
              <Form.Control
                type="date"
                name="joiningDate"
                value={editData.joiningDate ?? ""}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Monthly Rent</Form.Label>
              <Form.Control
                type="number"
                name="monthlyRent"
                value={editData.monthlyRent ?? ""}
                onChange={handleChange}
                min="0"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                name="status"
                value={editData.status ?? "Active"}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </Form.Select>
            </Form.Group>

            <div className="form-buttons">
              <Button
                type="button"
                className="cancel-btn"
                onClick={handleClose}
              >
                Cancel
              </Button>

              <Button type="submit" className="submit-btn">
                Update Tenant
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* delete model */}
      <Modal
        show={showDelete}
        onHide={() => setShowDelete(false)}
        centered
        className="delete-modal"
      >
        <Modal.Body>
          <div className="delete-modal-content">
            <div className="delete-modal-icon">
              <FiTrash2 />
            </div>

            <h3>Delete Tenant?</h3>

            <p>
              Are you sure you want to delete
              <strong> {selectedTenant?.name}</strong>?
            </p>

            <div className="delete-modal-actions">
              <button
                className="delete-cancel-btn"
                onClick={() => setShowDelete(false)}
              >
                Cancel
              </button>

              <button className="confirm-delete-btn" onClick={confirmDelete}>
                Delete Tenant
              </button>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      {/* view datails model */}

      <Modal
  show={showview}
  onHide={() => setShowView(false)}
  centered
  size="lg"
  className="view-modal"
>
  <Modal.Header closeButton>
    <Modal.Title>Tenant Details</Modal.Title>
  </Modal.Header>

  <Modal.Body>
    {viewdata && (
      <>
        <div className="view-profile">
          <div className="view-avatar">
            {viewdata.name?.charAt(0)}
          </div>

          <div>
            <h3>{viewdata.name}</h3>
            <p>Tenant ID: {viewdata.id}</p>
            <span
              className={`tenant-status ${viewdata.status?.toLowerCase()}`}
            >
              {viewdata.status}
            </span>
          </div>
        </div>

        <h4 className="view-heading">
          Personal Information
        </h4>

        <div className="view-grid">
          <div>
            <label>Email</label>
            <p>{viewdata.email || "N/A"}</p>
          </div>

          <div>
            <label>Phone Number</label>
            <p>{viewdata.phone || "N/A"}</p>
          </div>

          <div>
            <label>Gender</label>
            <p>{viewdata.gender || "N/A"}</p>
          </div>

          <div>
            <label>Occupation</label>
            <p>{viewdata.occupation || "N/A"}</p>
          </div>

          <div>
            <label>Permanent Address</label>
            <p>{viewdata.address || "N/A"}</p>
          </div>

          <div>
            <label>Emergency Contact</label>
            <p>{viewdata.emergencyContact || "N/A"}</p>
          </div>
        </div>

        <h4 className="view-heading">
          Accommodation & Payment Details
        </h4>

        <div className="view-grid">
          <div>
            <label>Room Number</label>
            <p>{viewdata.roomNumber || "N/A"}</p>
          </div>

          <div>
            <label>Joining Date</label>
            <p>{viewdata.joiningDate || "N/A"}</p>
          </div>

          <div>
            <label>Monthly Rent</label>
            <p>₹{viewdata.monthlyRent ?? 0}</p>
          </div>

          <div>
            <label>Security Deposit</label>
            <p>₹{viewdata.securityDeposit ?? 0}</p>
          </div>
        </div>
      </>
    )}
  </Modal.Body>

  <Modal.Footer>
    <Button onClick={() => setShowView(false)}>
      Close
    </Button>
  </Modal.Footer>
</Modal>
    </>
  );
}
export default Tenents;
