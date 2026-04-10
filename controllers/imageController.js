const images = [
  { id: 1, title: "Modern Architecture", url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800", category: "Buildings" },
  { id: 2, title: "Tropical Beach", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800", category: "Nature" },
  { id: 3, title: "Tech Workspace", url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800", category: "Technology" },
  { id: 4, title: "Mountain Peak", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800", category: "Nature" },
  { id: 5, title: "Abstract Light", url: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800", category: "Art" },
  { id: 6, title: "City Skyline", url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=800", category: "Buildings" },
  { id: 7, title: "Forest Path", url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800", category: "Nature" },
  { id: 8, title: "Cyberpunk Street", url: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=800", category: "Technology" },
  { id: 9, title: "Gourmet Coffee", url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800", category: "Food" },
  { id: 10, title: "Minimalist Interior", url: "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=800", category: "Buildings" },
  { id: 11, title: "Galaxy Nebula", url: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=800", category: "Nature" },
  { id: 12, title: "Vintage Camera", url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800", category: "Technology" },
  { id: 13, title: "Classic Sports Car", url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800", category: "Cars" },
  { id: 14, title: "Desert Sunset", url: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?q=80&w=800", category: "Nature" },
  { id: 15, title: "Neon Portrait", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800", category: "Art" }
];

exports.getAllImages = (req, res) => {
  res.json(images);
};

exports.getImageById = (req, res) => {
  const image = images.find((i) => i.id === parseInt(req.params.id));
  if (!image) return res.status(404).json({ message: "Image not found" });
  res.json(image);
};
