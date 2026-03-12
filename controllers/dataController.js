const dataController = (req, res) => {
    res.json({
        message: "This is some data",
        timestamp: new Date()
    });
};

module.exports = dataController;