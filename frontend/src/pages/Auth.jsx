import { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import 'animate.css';

function Auth({ toast }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({ username: "", email: "", password: "" });
    setShowPassword(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin
      ? "http://127.0.0.1:8000/api/login/"
      : "http://127.0.0.1:8000/api/register/";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Invalid credentials or registration failed");

      const data = await response.json();

      if (isLogin && data.access) {
        localStorage.setItem("token", data.access);
        localStorage.setItem("refresh", data.refresh);
        localStorage.setItem("username", formData.username);

        toast.success("Logged in!");
        window.location.href = "/";
      } else {
        toast.success("Registered successfully!");
        setIsLogin(true); // Switch to login after registration
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated background elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '10%',
        width: '300px',
        height: '300px',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite',
        filter: 'blur(40px)'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '10%',
        width: '200px',
        height: '200px',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite reverse',
        filter: 'blur(40px)'
      }}></div>

      <Container className="d-flex align-items-center justify-content-center">
        <Row className="w-100 justify-content-center">
          <Col md={6} lg={5}>
            <Card style={{
              background: 'rgba(255, 255, 255, 0.25)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              padding: '40px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              boxShadow: '0 25px 45px rgba(0, 0, 0, 0.1)',
              position: 'relative',
              animation: 'slideInUp 0.8s ease-out'
            }} className="border-0">
              
              {/* Header */}
              <div style={{
                textAlign: 'center',
                marginBottom: '30px'
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  background: 'linear-gradient(135deg, #ff6b6b, #feca57)',
                  borderRadius: '50%',
                  margin: '0 auto 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '32px',
                  color: 'white',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
                  animation: 'pulse 2s infinite'
                }}>
                  🔐
                </div>
                <h3 style={{
                  color: 'white',
                  fontSize: '28px',
                  fontWeight: '700',
                  margin: '0',
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)'
                }}>
                  {isLogin ? "Welcome Back" : "Join Us"}
                </h3>
                <p style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  margin: '10px 0 0',
                  fontSize: '16px'
                }}>
                  {isLogin ? "Sign in to your account" : "Create your account"}
                </p>
              </div>

              <Form onSubmit={handleSubmit}>
                {/* Username */}
                <Form.Group className="mb-3" controlId="formUsername">
                  <div style={{
                    position: 'relative',
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '15px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease'
                  }} className="input-group modern-input">
                    <span style={{
                      position: 'absolute',
                      left: '15px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'rgba(255, 255, 255, 0.7)',
                      fontSize: '18px',
                      zIndex: 2
                    }}>
                      👤
                    </span>
                    <Form.Control
                      type="text"
                      name="username"
                      placeholder="Username"
                      value={formData.username}
                      onChange={handleChange}
                      required
                      style={{
                        paddingLeft: '50px',
                        padding: '15px 15px 15px 50px',
                        background: 'transparent',
                        border: 'none',
                        outline: 'none',
                        color: 'white',
                        fontSize: '16px',
                        fontWeight: '500',
                        boxShadow: 'none'
                      }}
                    />
                  </div>
                </Form.Group>

                {/* Email (only for register) */}
                {!isLogin && (
                  <Form.Group className="mb-3" controlId="formEmail" style={{
                    animation: 'slideInRight 0.5s ease-out'
                  }}>
                    <div style={{
                      position: 'relative',
                      background: 'rgba(255, 255, 255, 0.2)',
                      borderRadius: '15px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      overflow: 'hidden',
                      transition: 'all 0.3s ease'
                    }} className="input-group modern-input">
                      <span style={{
                        position: 'absolute',
                        left: '15px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'rgba(255, 255, 255, 0.7)',
                        fontSize: '18px',
                        zIndex: 2
                      }}>
                        📧
                      </span>
                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        style={{
                          paddingLeft: '50px',
                          padding: '15px 15px 15px 50px',
                          background: 'transparent',
                          border: 'none',
                          outline: 'none',
                          color: 'white',
                          fontSize: '16px',
                          fontWeight: '500',
                          boxShadow: 'none'
                        }}
                      />
                    </div>
                  </Form.Group>
                )}

                {/* Password with eye icon */}
                <Form.Group className="mb-4" controlId="formPassword">
                  <div style={{
                    position: 'relative',
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '15px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease'
                  }} className="input-group modern-input">
                    <span style={{
                      position: 'absolute',
                      left: '15px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'rgba(255, 255, 255, 0.7)',
                      fontSize: '18px',
                      zIndex: 2
                    }}>
                      🔒
                    </span>
                    <Form.Control
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      style={{
                        padding: '15px 50px 15px 50px',
                        background: 'transparent',
                        border: 'none',
                        outline: 'none',
                        color: 'white',
                        fontSize: '16px',
                        fontWeight: '500',
                        boxShadow: 'none'
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        right: '15px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'rgba(255, 255, 255, 0.7)',
                        fontSize: '18px',
                        cursor: 'pointer',
                        zIndex: 2,
                        transition: 'color 0.3s ease'
                      }}
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </span>
                  </div>
                </Form.Group>

                <Button 
                  variant="primary" 
                  type="submit" 
                  className="w-100 modern-button"
                  style={{
                    padding: '15px',
                    background: 'linear-gradient(135deg, #ff6b6b, #feca57)',
                    border: 'none',
                    borderRadius: '15px',
                    color: 'white',
                    fontSize: '18px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 10px 30px rgba(255, 107, 107, 0.3)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  {isLogin ? "Sign In ✨" : "Create Account 🚀"}
                </Button>
              </Form>

              <div style={{
                textAlign: 'center',
                marginTop: '25px'
              }}>
                <span style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  fontSize: '16px'
                }}>
                  {isLogin ? "Don't have an account?" : "Already have one?"}{" "}
                </span>
                <Button 
                  variant="link" 
                  onClick={toggleMode}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#feca57',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                    transition: 'color 0.3s ease',
                    padding: '0'
                  }}
                >
                  {isLogin ? "Register here" : "Login here"}
                </Button>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>

      <style jsx>{`
        .modern-input:hover {
          transform: scale(1.02);
          box-shadow: 0 10px 30px rgba(255, 255, 255, 0.1);
        }
        
        .modern-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 40px rgba(255, 107, 107, 0.4);
        }
        
        ::placeholder {
          color: rgba(255, 255, 255, 0.6) !important;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
}

export default Auth;