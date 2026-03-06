import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActionArea,
  TextField,
  InputAdornment,
  Box,
  Chip,
  CircularProgress
} from '@mui/material';
import { Search, Restaurant } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [popularItems, setPopularItems] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [restaurantsRes, itemsRes] = await Promise.all([
        api.get('/restaurants?limit=6'),
        api.get('/ai/recommendations/popular?limit=8')
      ]);
      setRestaurants(restaurantsRes.data.data || []);
      setPopularItems(itemsRes.data.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (search.trim()) {
      navigate(`/restaurants?search=${encodeURIComponent(search)}`);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h2" component="h1" gutterBottom>
          🍔 Welcome to Foodon
        </Typography>
        <Typography variant="h5" color="text.secondary" gutterBottom>
          Delicious food delivered to your door
        </Typography>
        <Box sx={{ mt: 4, maxWidth: 600, mx: 'auto' }}>
          <TextField
            fullWidth
            placeholder="Search restaurants or dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              )
            }}
          />
        </Box>
      </Box>

      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Popular Restaurants
      </Typography>
      <Grid container spacing={3} sx={{ mb: 6 }}>
        {restaurants.map((restaurant) => (
          <Grid item xs={12} sm={6} md={4} key={restaurant._id}>
            <Card>
              <CardActionArea onClick={() => navigate(`/restaurants/${restaurant._id}`)}>
                <CardMedia
                  component="img"
                  height="200"
                  image={restaurant.image || 'https://via.placeholder.com/300x150?text=Food'}
                  alt={restaurant.name}
                />
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {restaurant.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {restaurant.cuisine.join(', ')}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                    <Chip
                      label={`⭐ ${restaurant.rating.average.toFixed(1)}`}
                      size="small"
                    />
                    <Chip
                      label={`${restaurant.deliveryTime.min}-${restaurant.deliveryTime.max} min`}
                      size="small"
                      variant="outlined"
                    />
                  </Box>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Popular Dishes
      </Typography>
      <Grid container spacing={3}>
        {popularItems.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item._id}>
            <Card>
              <CardActionArea onClick={() => navigate(`/restaurants/${item.restaurant._id}`)}>
                <CardMedia
                  component="img"
                  height="150"
                  image={item.image || ' https://via.placeholder.com/400x200?text=Restaurant'}
                  alt={item.name}
                />
                <CardContent>
                  <Typography variant="subtitle1" gutterBottom noWrap>
                    {item.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {item.restaurant.name}
                  </Typography>
                  <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                    ₹{item.price}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Home;

