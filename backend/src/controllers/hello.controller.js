const getHello = (req, res) => {
    res.json({ message: "¡Hola desde el Backend!" });
};

module.exports = { getHello };