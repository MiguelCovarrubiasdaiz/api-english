const CalendarRepository = require('../repositories/CalendarRepository');

class CalendarService {
  constructor() {
    this.calendarRepository = new CalendarRepository();
  }

  async getEvents(userId, filters = {}) {
    const { startDate, endDate } = filters;

    const events = await this.calendarRepository.findByUserAndDateRange(
      userId,
      startDate,
      endDate
    );

    return { events };
  }

  async createEvent(userId, eventData) {
    const { title, description, eventType, startDatetime, endDatetime, isRecurring, recurrencePattern } = eventData;

    // Validate event data
    this.validateEventData(eventData);
    console.log({
        userId,
        title,
        description,
        eventType,
        startDatetime,
        endDatetime,
        isRecurring: isRecurring || false,
        recurrencePattern
    });

    const event = await this.calendarRepository.createEvent({
      userId,
      title,
      description,
      eventType,
      startDatetime,
      endDatetime,
      isRecurring: isRecurring || false,
      recurrencePattern
    });

    return {
      message: 'Event created successfully',
      event
    };
  }

  async updateEvent(eventId, userId, updateData) {
    // Validate update data
    this.validateEventData(updateData, false);

    const updated = await this.calendarRepository.updateEvent(eventId, userId, updateData);

    if (!updated) {
      throw new Error('Event not found');
    }

    return { message: 'Event updated successfully' };
  }

  async deleteEvent(eventId, userId) {
    const deleted = await this.calendarRepository.delete(eventId, userId);

    if (!deleted) {
      throw new Error('Event not found');
    }

    return { message: 'Event deleted successfully' };
  }

  validateEventData(data, isCreate = true) {
    if (isCreate) {
      if (!data.title?.trim()) {
        throw new Error('Title is required');
      }
      if (!['class', 'study', 'practice'].includes(data.eventType)) {
        throw new Error('Invalid event type');
      }
      if (!data.startDatetime || !data.endDatetime) {
        throw new Error('Start and end datetime are required');
      }
    }

    if (data.startDatetime && data.endDatetime) {
      const start = new Date(data.startDatetime);
      const end = new Date(data.endDatetime);

      if (start >= end) {
        throw new Error('End time must be after start time');
      }
    }

    if (data.recurrencePattern && !['daily', 'weekly', 'monthly'].includes(data.recurrencePattern)) {
      throw new Error('Invalid recurrence pattern');
    }
  }
}

module.exports = CalendarService;