

export default (sequelize, DataTypes) => {
    const WatchlistModel = sequelize.define(
        'Watchlist',
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            titles: {
                type: DataTypes.JSONB,
                allowNull: false
            }
        },
        {
            tableName: 'watchlist',
            timestamps: false
        }
    )

    return WatchlistModel;
}