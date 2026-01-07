import Sequelize from "sequelize";
import sequelize from "../config/db.js";
import WatchlistModel from './WatchlistModel.js';
import TitleModel from './titleModel.js';

const Watchlist = WatchlistModel(sequelize, Sequelize.DataTypes);
const Title = TitleModel(sequelize, Sequelize.DataTypes);

const db = { sequelize, Sequelize, Watchlist, Title };
export default db;

