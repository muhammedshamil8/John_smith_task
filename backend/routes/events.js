

const express = require('express');
const router = express.Router();
const eventController = require('../controller/eventController');

router.post('/', eventController.createEvent);
router.post('/:id/registrations', eventController.registerToEvent);
router.get('/:id', eventController.getEventByRegisterCount);
router.get('/', eventController.getAllEvents);

module.exports = router;