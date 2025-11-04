import React from "react";

const categories = [
  "All",
  "Music",
  "Gaming",
  "News",
  "Live",
  "Movies",
  "Sports",
  "Podcasts",
  "String",
  "Top Gun",
  "Ed Sheeran",
  "Album",
  "T series",
  "Animation",
  "Electric Pop",
  "Action",
  "Thriller",
];

const CategoryBar: React.FC = () => {
  return (
    <div className="category__bar">
      {categories.map((cat) => (
        <button key={cat}>{cat}</button>
      ))}
    </div>
  );
};

export default CategoryBar;
