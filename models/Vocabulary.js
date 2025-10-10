const {DataTypes} = require('sequelize');
const {sequelize} = require('../config/database');
const User = require('./User');

const Vocabulary = sequelize.define('Vocabulary', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    word: {
        type: DataTypes.STRING,
        allowNull: false
    },
    definition: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    definitionEnglish: {
        type: DataTypes.TEXT
    },
    context: {
        type: DataTypes.TEXT
    },
    exampleSentenceEnglish: {
        type: DataTypes.TEXT
    },
    exampleSentenceSpanish: {
        type: DataTypes.TEXT
    },
    difficultyLevel: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
        validate: {
            min: 1,
            max: 5
        },
    },
    timesReviewed: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
    },
    nextReviewDate: {
        type: DataTypes.DATEONLY,
    },
    isMastered: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'vocabulary',
    timestamps: true,

});

Vocabulary.belongsTo(User, {foreignKey: 'userId', as: 'user'});
User.hasMany(Vocabulary, {foreignKey: 'userId', as: 'vocabulary'});

module.exports = Vocabulary;