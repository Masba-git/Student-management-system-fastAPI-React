import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { studentsAPI, authAPI } from '../services/api';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalStudents: 0,
    departments: [],
  });
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    fetchStats();
    fetchCurrentUser();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await studentsAPI.getAll(1, 100);
      const students = response.data.items;
      
      // Calculate department distribution
      const deptCount = {};
      students.forEach(student => {
        deptCount[student.department] = (deptCount[student.department] || 0) + 1;
      });
      
      setStats({
        totalStudents: response.data.total,
        departments: Object.entries(deptCount).map(([name, count]) => ({ name, count })),
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchCurrentUser = async () => {
    try {
      const response = await authAPI.getCurrentUser();
      setCurrentUser(response.data);
    } catch (error) {
      console.error('Error fetching user:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    navigate('/login');
  };

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <h2>Dashboard</h2>
            <Button variant="outline-danger" onClick={handleLogout}>
              Logout
            </Button>
          </div>
          {currentUser && <p>Welcome, {currentUser.username}!</p>}
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Total Students</Card.Title>
              <Card.Text style={{ fontSize: '48px', fontWeight: 'bold' }}>
                {stats.totalStudents}
              </Card.Text>
              <Button variant="primary" onClick={() => navigate('/students')}>
                View All Students
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>Quick Actions</Card.Title>
              <div className="d-grid gap-2">
                <Button variant="success" onClick={() => navigate('/students/add')}>
                  Add New Student
                </Button>
                <Button variant="info" onClick={() => navigate('/students')}>
                  Manage Students
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {stats.departments.length > 0 && (
        <Row>
          <Col>
            <Card>
              <Card.Header>
                <h5>Department Distribution</h5>
              </Card.Header>
              <Card.Body>
                <Row>
                  {stats.departments.map((dept, index) => (
                    <Col md={4} key={index} className="mb-3">
                      <Card className="bg-light">
                        <Card.Body>
                          <Card.Title>{dept.name}</Card.Title>
                          <Card.Text className="h3">{dept.count}</Card.Text>
                          <Card.Text>Students</Card.Text>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default Dashboard;