export default (sequelize, DataTypes) => {
    const Title = sequelize.define(
        'Title',
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            title: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },
            count: {
                type: DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 1
            }
        },
        {
            tableName: 'title',
            timestamps: false
        }
    );

    return Title;
};
