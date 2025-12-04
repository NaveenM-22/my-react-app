import { useState } from "react";
const AddPhoto = () => {
  const [formData, setFormData] = useState({
    albumId: 1,
    title: "",
    url: "",
    showData: true,
    price: 0,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    console.log(formData);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <div>
      <form action="">
        <label>Album ID</label>
        <input
          type="text"
          name="albumId"
          value={formData.albumId}
          onChange={handleChange}
        />

        {/* <label>ID</label>
        <input
          type="number"
          name="Id"
          value={formData.Id}
          onChange={handleChange}
        /> */}
        <br />
        <label>title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />
        {/* <br />
        <label>thumbnailURL</label>
        <input
          type="text"
          name="thumbnailUrl"
          value={formData.thumbnailUrl}
          onChange={handleChange}
        /> */}
        <br />
        <label>ShowData</label>
        <input
          type="boolean"
          name="showData"
          value={formData.showData}
          onChange={handleChange}
        />
        <br />
        <label>price</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
        />
        <br />
        <button type="submit" onSubmit={handleSubmit}>
          Submit
        </button>
      </form>
    </div>
  );
};
export default AddPhoto;
