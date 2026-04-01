import React, { useEffect, useState } from 'react';
import { Container, Card, Button, Row, Col, Alert } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { studentsAPI } from '../services/api';

const StudentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStudent();
  }, [id]);

  const fetchStudent = async () => {
    try {
      const response = await studentsAPI.getById(id);
      setStudent(response.data);
    } catch (error) {
      setError('Failed to load student details');
      toast.error('Failed to load student');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await studentsAPI.delete(id);
        toast.success('Student deleted successfully');
        navigate('/students');
      } catch (error) {
        toast.error('Failed to delete student');
      }
    }
  };

  if (loading) {
    return (
      <Container className="mt-4">
        <div className="text-center">Loading...</div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">{error}</Alert>
        <Button onClick={() => navigate('/students')}>Back to Students</Button>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Card>
        <Card.Header as="h3">Student Details</Card.Header>
        <Card.Body>
          <Row>
            <Col md={6}>
              <p><strong>ID:</strong> {student.id}</p>
              <p><strong>Name:</strong> {student.name}</p>
              <p><strong>Email:</strong> {student.email}</p>
              <p><strong>Phone:</strong> {student.phone}</p>
              <p><strong>Department:</strong> {student.department}</p>
              <p><strong>Semester:</strong> {student.semester}</p>
              <p><strong>Address:</strong> {student.address}</p>
              <p><strong>Created At:</strong> {new Date(student.created_at).toLocaleString()}</p>
            </Col>
          </Row>
          
          <div className="d-flex gap-2 mt-3">
            <Button variant="warning" onClick={() => navigate(`/students/edit/${student.id}`)}>
              Edit Student
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete Student
            </Button>
            <Button variant="secondary" onClick={() => navigate('/students')}>
              Back to List
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default StudentDetails;