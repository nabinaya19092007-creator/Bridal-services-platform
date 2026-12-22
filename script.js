const artists=[
{name:"Priya Sharma",cat:"Makeup",price:15000,rating:4.9,city:"Chennai",img:"https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600"},
{name:"Anitha Rani",cat:"Mehndi",price:5000,rating:4.8,city:"Madurai",img:"https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600"},
{name:"Karthik Studio",cat:"Photography",price:25000,rating:5,city:"Chennai",img:"https://images.unsplash.com/photo-1519741497674-611481863552?w=600"},
{name:"Divya Lakshmi",cat:"Styling",price:8000,rating:4.7,city:"Coimbatore",img:"https://images.unsplash.com/photo-1594552072238-b8a33785b261?w=600"}
];
function header(){
document.write(`<header><div class="logo">💍 BridalGlow</div><nav>
<a href="index.html">Home</a><a href="services.html">Services</a>
<a href="artists.html">Artists</a><a href="gallery.html">Gallery</a>
<a href="reviews.html">Reviews</a><a href="dashboard.html">Dashboard</a></nav>
<a class="btn" href="login.html">Login</a></header>`);
}
function footer(){
document.write(`<footer><h3>BridalGlow</h3><p>hello@bridalglow.com | +91 98765 43210</p><p>© 2026 BridalGlow</p></footer>`);
}
function book(name){localStorage.setItem("booking",name+" - Booked ✅");alert("Booking Confirmed ✅");}
function wish(name){localStorage.setItem("wishlist",name);alert("Added to Wishlist ❤️");}
