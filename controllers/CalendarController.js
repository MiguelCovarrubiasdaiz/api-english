const CalendarService = require('../services/CalendarService');

class CalendarController {
  constructor() {
    this.calendarService = new CalendarService();
  }

  getEvents = async (req, res) => {
    try {
      const { startDate, endDate } = req.query;

      const result = await this.calendarService.getEvents(req.user.id, {
        startDate,
        endDate
      });

      res.json(result);
    } catch (error) {
      console.error('Get calendar events error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  };

  createEvent = async (req, res) => {
    try {
      const eventData = req.body;

      const result = await this.calendarService.createEvent(req.user.id, eventData);

      res.status(201).json(result);
    } catch (error) {
      console.error('Create calendar event error:', error);

      if (error.message.includes('required') || error.message.includes('Invalid')) {
        return res.status(400).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  updateEvent = async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const result = await this.calendarService.updateEvent(id, req.user.id, updateData);

      res.json(result);
    } catch (error) {
      console.error('Update calendar event error:', error);

      if (error.message === 'Event not found') {
        return res.status(404).json({ error: error.message });
      }

      if (error.message.includes('Invalid') || error.message.includes('must be')) {
        return res.status(400).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };

  deleteEvent = async (req, res) => {
    try {
      const { id } = req.params;

      const result = await this.calendarService.deleteEvent(id, req.user.id);

      res.json(result);
    } catch (error) {
      console.error('Delete calendar event error:', error);

      if (error.message === 'Event not found') {
        return res.status(404).json({ error: error.message });
      }

      res.status(500).json({ error: 'Server error' });
    }
  };
}

module.exports = CalendarController;