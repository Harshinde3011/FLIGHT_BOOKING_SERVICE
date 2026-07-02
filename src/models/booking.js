'use strict';
import { Model } from 'sequelize';
import { BOOKING_ENUM } from '../utils/common/helper';

const { BOOKED, CANCELED, INITIATED, PENDING } = BOOKING_ENUM;

export default (sequelize, DataTypes) => {
  class Booking extends Model {
    static associate(models) {

    }
  }
  Booking.init({
    flightId: { 
      type: DataTypes.INTEGER,
      allowNull: false
    },
    userId:{
      type: DataTypes.INTEGER,
      allowNull: false
    },
    status:{ 
      type: DataTypes.ENUM,
      values: [BOOKED, CANCELED, INITIATED, PENDING],
      defaultValue: PENDING
    },
    noOfSeats: {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 1
    },
    totalCost:{ 
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Booking',
  });
  return Booking;
};