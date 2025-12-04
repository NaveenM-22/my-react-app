import Card from "./Card";
import AddPhoto from "./AddPhoto";
import "./MainContent.css";
const MainContent = (props) => {
  const { titleName, photos } = props;
  console.log(photos);
  const sortedList = photos.filter((photo) => photo.price > 300);
  return (
    <div className="MainContent">
      <p>Hello,Please find the course list below</p>
      <h4>{titleName}</h4>
      <div className="CardContainer">
        {/* //this can be done outside the return as well by creating a variable and
        doing the map and calling it here */}
        {sortedList.map((photo) => (
          <Card
            key={photo.id}
            albumId={photo.albumId}
            id={photo.id}
            title={photo.title}
            thumbnailUrl={photo.thumbnailUrl}
            url={photo.url}
            showData={photo.showData}
            price={photo.price}
          />
        ))}
        <AddPhoto />
      </div>
    </div>
  );
};

export default MainContent;
