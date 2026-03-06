import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  LinearProgress
} from '@mui/material';
import { useContext } from 'react';
import { SocketContext } from '../context/SocketContext';
import api from '../utils/api';

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const socket = useContext(SocketContext);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
    if (socket) {
      socket.emit('join-room', id);
      socket.on('order-update', (data) => {
        if (data.orderId === id) {
          fetchOrder();
        }
      });
      return () => {
        socket.off('order-update');
      };
    }
  }, [id, socket]);

  const fetchOrder = async () => {
    try {
      const response = await api.get(`/orders/${id}`);
      setOrder(response.data.data);
    } catch (error) {
      console.error('Error fetching order:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  if (!order) {
    return (
      <Container>
        <Typography variant="h6" color="error">
          Order not found
        </Typography>
      </Container>
    );
  }

  const steps = ['Pending', 'Confirmed', 'Preparing', 'Ready', 'Out for Delivery', 'Delivered'];
  const statusIndex = {
    pending: 0,
    confirmed: 1,
    preparing: 2,
    ready: 3,
    'out-for-delivery': 4,
    delivered: 5,
    cancelled: -1
  };

  const currentStep = statusIndex[order.status] || 0;

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Order Details
      </Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Order #{order._id.slice(-8)}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Restaurant: {order.restaurant?.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Placed on: {new Date(order.createdAt).toLocaleString()}
          </Typography>
          <Chip
            label={order.status.replace('-', ' ').toUpperCase()}
            color={order.status === 'delivered' ? 'success' : 'primary'}
            sx={{ mt: 1 }}
          />
        </CardContent>
      </Card>

      {order.status !== 'cancelled' && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Order Status
            </Typography>
            <Stepper activeStep={currentStep} alternativeLabel sx={{ mt: 3 }}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
          </CardContent>
        </Card>
      )}

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Order Items
          </Typography>
          {order.items.map((item, index) => (
            <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body1">
                {item.menuItem?.name} x {item.quantity}
              </Typography>
              <Typography variant="body1">
                ₹{(item.price * item.quantity).toFixed(2)}
              </Typography>
            </Box>
          ))}
        </CardContent>
      </Card>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Delivery Address
          </Typography>
          <Typography variant="body2">
            {order.deliveryAddress?.street}
          </Typography>
          <Typography variant="body2">
            {order.deliveryAddress?.city}, {order.deliveryAddress?.state} {order.deliveryAddress?.zipCode}
          </Typography>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography>Subtotal</Typography>
            <Typography>₹{order.subtotal.toFixed(2)}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography>Delivery Fee</Typography>
            <Typography>₹{order.deliveryFee.toFixed(2)}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
            <Typography variant="h6">Total</Typography>
            <Typography variant="h6" color="primary">
              ₹{order.total.toFixed(2)}
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Payment Method: {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Order Confirmation'}
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
};

export default OrderDetail;

