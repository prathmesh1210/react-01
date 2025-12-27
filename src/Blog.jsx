import "./Blog.css";

const Blog =()=>{

    const title="React-Js";
    const  author="Prathmesh";
    const description="Created the react-js project";
    
    const containerStyle={
         fontFamily: "Arial, sans-serif",
    color: "#333"
    };
 
  const titleStyle = {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "10px"
  };

  const authorStyle = {
    fontSize: "16px",
    fontStyle: "italic",
    marginBottom: "15px"
  };

  const descriptionStyle = {
    fontSize: "14px",
    lineHeight: "1.6"
  };

  return (
    <div className="blog-container" style={containerStyle}>
      <h2 style={titleStyle}>{title}</h2>
      <p style={authorStyle}>By {author}</p>
      <p style={descriptionStyle}>{description}</p>
    </div>
  );
};

export default Blog;
