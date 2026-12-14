import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Cart from './pages/Cart';

import Home from './pages/Home';
import Login from './pages/login';

import Register from './pages/Register';
import { ToastContainer } from 'react-toastify';
import Protect from './utils/Protect';
import Unauthorized from './pages/Unauthorized';
import AdminLayout from './layout/AdminLayout';
import ListProduct from './admin/ListProduct';
import EditProduct from './admin/EditProduct';
import AddProduct from './admin/AddProduct';
import Dashboard from './admin/Dashboard';
import ListUsers from './admin/ListUsers';
import UserLayout from './layout/UserLayout';


const CART_KEY = 'foodCartItems';

function App() {
  const foods = [
{
"id": 1,
"name": "Classic Chicken Burger",
"category": "Burger",
"price": 180,
"rating": 4.5,
"isAvailable": true,
"isVeg": false,
"description": "Juicy grilled chicken with lettuce, cheese and special sauce.",
"image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
},
{
"id": 2,
"name": "Cheese Burger",
"category": "Burger",
"price": 150,
"rating": 4.3,
"isAvailable": true,
"isVeg": false,
"description": "Classic burger topped with melted cheddar cheese.",
"image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj6vjbvU5KAq7lFbHOhxL2EaY1ffDfzprDmgJIFkEQYvTyftFrluLjFFcV1ONWX2l7-YorM8cYR23BPSlN9kIt3sjRCXW01ym3RugxaOu_4g&s=10"
},
{
"id": 3,
"name": "Veg Burger",
"category": "Burger",
"price": 120,
"rating": 4.1,
"isAvailable": true,
"isVeg": true,
"description": "Fresh vegetable patty with lettuce and creamy sauce.",
"image": "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500"
},
{
"id": 4,
"name": "Margherita Pizza",
"category": "Pizza",
"price": 220,
"rating": 4.6,
"isAvailable": true,
"isVeg": true,
"description": "Classic pizza with mozzarella cheese and tomato sauce.",
"image": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500"
},
{
"id": 5,
"name": "Chicken Pepper Pizza",
"category": "Pizza",
"price": 320,
"rating": 4.7,
"isAvailable": true,
"isVeg": false,
"description": "Pizza topped with chicken, peppers and mozzarella.",
"image": "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500"
},
{
"id": 6,
"name": "Veggie Pizza",
"category": "Pizza",
"price": 250,
"rating": 4.2,
"isAvailable": true,
"isVeg": true,
"description": "Loaded with fresh vegetables and cheese.",
"image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
},
{
"id": 7,
"name": "Alfredo Pasta",
"category": "Pasta",
"price": 240,
"rating": 4.5,
"isAvailable": true,
"isVeg": true,
"description": "Creamy Alfredo pasta with parmesan cheese.",
"image": "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500"
},
{
"id": 8,
"name": "Chicken Pasta",
"category": "Pasta",
"price": 280,
"rating": 4.6,
"isAvailable": true,
"isVeg": false,
"description": "Pasta with tender chicken and creamy sauce.",
"image": "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=500"
},
{
"id": 9,
"name": "Spaghetti Bolognese",
"category": "Pasta",
"price": 260,
"rating": 4.4,
"isAvailable": false,
"isVeg": false,
"description": "Spaghetti served with rich meat sauce.",
"image": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500"
},
{
"id": 10,
"name": "Caesar Salad",
"category": "Salad",
"price": 160,
"rating": 4.3,
"isAvailable": true,
"isVeg": true,
"description": "Fresh lettuce, croutons and Caesar dressing.",
"image": "https://images.unsplash.com/photo-1551248429-40975aa4de74?w=500"
},
{
"id": 11,
"name": "Chicken Salad",
"category": "Salad",
"price": 220,
"rating": 4.5,
"isAvailable": true,
"isVeg": false,
"description": "Healthy salad with grilled chicken and fresh greens.",
"image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500"
},
{
"id": 12,
"name": "Fruit Salad",
"category": "Salad",
"price": 130,
"rating": 4.2,
"isAvailable": true,
"isVeg": true,
"description": "Fresh seasonal fruits served in a bowl.",
"image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500"
},
{
"id": 13,
"name": "Chocolate Brownie",
"category": "Dessert",
"price": 120,
"rating": 4.8,
"isAvailable": true,
"isVeg": true,
"description": "Rich chocolate brownie with a soft center.",
"image": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500"
},
{
"id": 14,
"name": "Vanilla Ice Cream",
"category": "Dessert",
"price": 90,
"rating": 4.2,
"isAvailable": true,
"isVeg": true,
"description": "Creamy vanilla ice cream.",
"image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCEcMOYtBrVi-Kcwp6hjbp5qJBpdmzQ5e1rqj4RtJztA&s=10"
},
{
"id": 15,
"name": "Chocolate Cake",
"category": "Dessert",
"price": 150,
"rating": 4.7,
"isAvailable": true,
"isVeg": true,
"description": "Chocolate cake with rich chocolate frosting.",
"image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
},
{
"id": 16,
"name": "Fresh Lime Juice",
"category": "Beverage",
"price": 70,
"rating": 4.1,
"isAvailable": true,
"isVeg": true,
"description": "Refreshing lime juice with a hint of mint.",
"image": "https://instacuppastore.com/cdn/shop/articles/mosambi-juice-recipe-sweet-lime_910d8493-f3e2-415f-b4d6-1c7d974f4341.jpg?v=1775928910&width=1100"
},
{
"id": 17,
"name": "Cold Coffee",
"category": "Beverage",
"price": 120,
"rating": 4.5,
"isAvailable": true,
"isVeg": true,
"description": "Chilled coffee blended with milk and ice.",
"image": "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
},
{
"id": 18,
"name": "Strawberry Milkshake",
"category": "Beverage",
"price": 140,
"rating": 4.4,
"isAvailable": false,
"isVeg": true,
"description": "Creamy milkshake made with fresh strawberries.",
"image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkkG3OqWDvuzFVNq8mTHoNOJNh0uEXm76ieMW1qlDa0g&s=10"
},
{
"id": 19,
"name": "French Fries",
"category": "Sides",
"price": 100,
"rating": 4.3,
"isAvailable": true,
"isVeg": true,
"description": "Crispy golden fries with seasoning.",
"image": "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
},
{
"id": 20,
"name": "Chicken Nuggets",
"category": "Sides",
"price": 170,
"rating": 4.5,
"isAvailable": true,
"isVeg": false,
"description": "Crispy chicken nuggets served with dipping sauce.",
"image": "https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=500"
}
];
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem(CART_KEY));
      return Array.isArray(savedCart) ? savedCart : [];
    } catch {
      return [];
    }
  });


  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  function handleAddToCart(food) {
    if (!food.isAvailable) return;

    setCartItems((items) => {
      const existingItem = items.find((item) => item.id === food.id);

      if (existingItem) {
        return items.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...items, { ...food, quantity: 1 }];
    });
  }

  function handleChangeQuantity(id, amount) {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + amount } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

 return (
  <BrowserRouter>

    <Routes>
      <Route element= {<UserLayout/>}>
 <Route
  path="/"
  element={
    <Home

      onAddToCart={handleAddToCart}/>
  }
/>

      <Route
        path="/cart"
        element={
          <Cart
            items={cartItems}
            onChangeQuantity={handleChangeQuantity}
          />
        }
      />
      <Route
        path="/login"
        element={<Login />}
      />
        <Route
        path="/register"
        element={<Register />}
      />

           </Route>
              <Route element={<Protect allowedRoles={["admin"]} />}>

          <Route path="/products/" element={<AdminLayout />}>

            <Route path="list" element={<ListProduct />} />

            <Route path="add" element={<AddProduct />} />
            <Route path="edit/:id" element={<EditProduct />} />

          </Route>

        </Route>
<Route element={<Protect allowedRoles={["admin", "user"]} />}>

    <Route element={<AdminLayout />}>

        <Route path="/dashboard" element={<Dashboard />} />

    </Route>

</Route>
 <Route element={<Protect allowedRoles={["admin"]} />}>

          <Route path="/admin/" element={<AdminLayout />}>

            <Route path="users" element={<ListUsers />} />

          </Route>

        </Route>

       <Route element={<Protect />}>

          <Route path="/unauthorized" element={<Unauthorized />} />

        </Route>
      
    </Routes>
  
    <ToastContainer />
  </BrowserRouter>
);

}

export default App;