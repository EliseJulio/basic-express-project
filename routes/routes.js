const express = require('express');
const router = express.Router();
const homeController = require('../controllers/homeController');
const aboutController = require('../controllers/aboutController');
const dataController = require('../controllers/dataController');
const greetNameController = require('../controllers/greetNameContoller');
const contactController = require('../controllers/contactController');
const usersController = require('../controllers/usersController');
const dataController = require('../controllers/dataController');

router.get('/', homeController);
router.get('/about', aboutController);
router.get('/contact', contactController);
router.get('/users', usersController.getAllUsers);
router.get('/users/:id', usersController.getUserById);
router.post('/users', usersController.createUser);
router.get('/search', (req, res) => {
    const name = req.query.name;
    res.send(`Search results for: ${name}`);
});
router.get('/data', dataController);

module.exports = router;
