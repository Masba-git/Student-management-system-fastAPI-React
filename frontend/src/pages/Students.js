import React, { useEffect, useState } from 'react';
import { Container, Table, Button, Form, Pagination, Row, Col, Card, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { studentsAPI } from '../services/api';

const Students = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, [page]);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await studentsAPI.getAll(page, 10);
      setStudents(response.data.items);
      setTotalPages(response.data.pages);
    } catch (error) {
      toast.error('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setSearchResults(null);
      fetchStudents();
      return;
    }
    
    try {
      const response = await studentsAPI.search(searchTerm);
      setSearchResults(response.data);
    } catch (error) {
      toast.error('Search failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await studentsAPI.delete(id);
        toast.success('Student deleted successfully');
        if (searchResults) {
          setSearchResults(searchResults.filter(s => s.id !== id));
        } else {
          fetchStudents();
        }
      } catch (error) {
        toast.error('Failed to delete student');
      }
    }
  };

  const displayedStudents = searchResults !== null ? searchResults : students;

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <h2>Students Management</h2>
            <Button variant="primary" onClick={() => navigate('/students/add')}>
              Add New Student
            </Button>
          </div>
        </Col>
      </Row>

      <Card className="mb-4">
        <Card.Body>
          <Row>
            <Col md={8}>
              <Form.Group>
                <Form.Control
                  type="text"
                  placeholder="Search by name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Button variant="info" onClick={handleSearch} className="w-100">
                Search
              </Button>
            </Col>
          </Row>
          {searchResults !== null && (
            <Alert variant="info" className="mt-3">
              Found {searchResults.length} result(s).{' '}
              <Button variant="link" onClick={() => {
                setSearchResults(null);
                setSearchTerm('');
                fetchStudents();
              }}>
                Clear Search
              </Button>
            </Alert>
          )}
        </Card.Body>
      </Card>

      {loading ? (
        <div className="text-center">Loading...</div>
      ) : (
        <>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {displayedStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.phone}</td>
                  <td>{student.department}</td>
                  <td>{student.semester}</td>
                  <td>
                    <Button
                      variant="info"
                      size="sm"
                      onClick={() => navigate(`/students/${student.id}`)}
                      className="me-2"
                    >
                      View
                    </Button>
                    <Button
                      variant="warning"
                      size="sm"
                      onClick={() => navigate(`/students/edit/${student.id}`)}
                      className="me-2"
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(student.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          {!searchResults && totalPages > 1 && (
            <Pagination className="justify-content-center">
              <Pagination.First onClick={() => setPage(1)} disabled={page === 1} />
              <Pagination.Prev onClick={() => setPage(page - 1)} disabled={page === 1} />
              {[...Array(totalPages)].map((_, idx) => (
                <Pagination.Item
                  key={idx + 1}
                  active={idx + 1 === page}
                  onClick={() => setPage(idx + 1)}
                >
                  {idx + 1}
                </Pagination.Item>
              ))}
              <Pagination.Next onClick={() => setPage(page + 1)} disabled={page === totalPages} />
              <Pagination.Last onClick={() => setPage(totalPages)} disabled={page === totalPages} />
            </Pagination>
          )}
        </>
      )}
    </Container>
  );
};

export default Students;