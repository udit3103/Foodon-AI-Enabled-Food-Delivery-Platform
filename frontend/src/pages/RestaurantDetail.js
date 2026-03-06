import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActionArea,
  Button,
  Box,
  Chip,
  TextField,
  InputAdornment,
  CircularProgress,
  Rating,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import { AddShoppingCart, Search } from '@mui/icons-material';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';

const RestaurantDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchRestaurant();
  }, [id]);

  useEffect(() => {
    filterItems();
  }, [search, categoryFilter, menuItems]);

  const fetchRestaurant = async () => {
    try {
      const [restaurantRes, menuRes] = await Promise.all([
        api.get(`/restaurants/${id}`),
        api.get(`/menu?restaurant=${id}`)
      ]);
      setRestaurant(restaurantRes.data.data);
      setMenuItems(menuRes.data.data || []);
      setFilteredItems(menuRes.data.data || []);
    } catch (error) {
      console.error('Error fetching restaurant:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterItems = () => {
    let filtered = [...menuItems];
    if (search) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (categoryFilter) {
      filtered = filtered.filter(item => item.category === categoryFilter);
    }
    setFilteredItems(filtered);
  };

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await api.post('/cart', {
        menuItemId: selectedItem._id,
        quantity
      });
      setSelectedItem(null);
      setQuantity(1);
      // Show success message (you can add a snackbar here)
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  if (!restaurant) {
    return (
      <Container>
        <Typography variant="h6" color="error">
          Restaurant not found
        </Typography>
      </Container>
    );
  }

  const categories = [...new Set(menuItems.map(item => item.category))];

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Card sx={{ mb: 4 }}>
        <CardMedia
          component="img"
          height="300"
          image={restaurant.image || 'https://via.placeholder.com/800x300?text=Restaurant'}
          alt={restaurant.name}
        />
        <CardContent>
          <Typography variant="h4" gutterBottom>
            {restaurant.name}
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            {restaurant.description}
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
            {restaurant.cuisine.map((c) => (
              <Chip key={c} label={c} />
            ))}
          </Box>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Rating value={restaurant.rating.average} readOnly precision={0.5} />
            <Typography variant="body2">
              {restaurant.rating.average.toFixed(1)} ({restaurant.rating.count} reviews)
            </Typography>
            <Chip
              label={`${restaurant.deliveryTime.min}-${restaurant.deliveryTime.max} min delivery`}
            />
            <Chip label={`₹${restaurant.deliveryFee} delivery fee`} />
          </Box>
        </CardContent>
      </Card>

      <Box sx={{ display: 'flex', gap: 2, mb: 4, flexWrap: 'wrap' }}>
        <TextField
          placeholder="Search menu..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            )
          }}
          sx={{ flexGrow: 1, minWidth: 200 }}
        />
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip
            label="All"
            onClick={() => setCategoryFilter('')}
            color={categoryFilter === '' ? 'primary' : 'default'}
          />
          {categories.map((cat) => (
            <Chip
              key={cat}
              label={cat}
              onClick={() => setCategoryFilter(cat)}
              color={categoryFilter === cat ? 'primary' : 'default'}
            />
          ))}
        </Box>
      </Box>

      <Grid container spacing={3}>
        {filteredItems.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item._id}>
            <Card>
              <CardActionArea onClick={() => setSelectedItem(item)}>
                <CardMedia
                  component="img"
                  height="200"
                  image={item.image || 'https://via.placeholder.com/400x200?text=Food'}
                  alt={item.name}
                />
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {item.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {item.description}
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                    <Typography variant="h6" color="primary">
                      ₹{item.price}
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<AddShoppingCart />}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedItem(item);
                      }}
                    >
                      Add
                    </Button>
                  </Box>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={Boolean(selectedItem)} onClose={() => setSelectedItem(null)}>
        <DialogTitle>{selectedItem?.name}</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" paragraph>
            {selectedItem?.description}
          </Typography>
          <Typography variant="h6" color="primary" gutterBottom>
            ₹{selectedItem?.price}
          </Typography>
          <TextField
            type="number"
            label="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            inputProps={{ min: 1 }}
            fullWidth
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelectedItem(null)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddToCart}>
            Add to Cart
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default RestaurantDetail;

