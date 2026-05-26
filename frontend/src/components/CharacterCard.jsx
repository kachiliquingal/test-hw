const CharacterCard = ({ name, image }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        borderRadius: "8px",
        margin: "10px",
        textAlign: "center",
        width: "150px",
      }}
    >
      <img
        src={image}
        alt={name}
        style={{ width: "100%", borderRadius: "50%" }}
      />
      <h3>{name}</h3>
    </div>
  );
};

export default CharacterCard;
