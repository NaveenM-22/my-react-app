import "./Card.css";
const Card = (props) => {
  const { albumId, id, thumbnailUrl, title, url, showData, price } = props;

  if (showData) {
    return (
      <div className="Card">
        <h4>Card Contents</h4>
        <p>{albumId}</p>
        <p>{id}</p>
        <img src={thumbnailUrl} alt="thumbnailURL" />
        <p>{title}</p>
        <a href={url}>Open</a>
        <h6>{price}</h6>
      </div>
    );
  } else {
    return (
      <div className="Card">
        <p>Data Not found</p>
      </div>
    );
  }
};

export default Card;
