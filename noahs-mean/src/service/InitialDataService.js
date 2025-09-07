const sqlite3 = require('sqlite3');
const {exit} = require("process");
const {DB, LOCATION} = require('../config/NOAHS_CONFIG')

let db = new sqlite3.Database(DB.dbName, sqlite3.OPEN_READWRITE, (err) => {
    if (err && err.code === "SQLITE_CANTOPEN") {
        createDatabase();
    } else if (err) {
        console.log("Getting error " + err);
        exit(1);
    }
});

function createDatabase() {
    const database = new sqlite3.Database(DB.dbName, async (err) => {
        if (err) {
            console.log("Getting error " + err);
            exit(1);
        }
        await createTables(database, DB.tableRoskilde)
        await initData(database, DB.tableRoskilde, LOCATION.roskilde)

        await createTables(database, DB.tableMenyHerning)
        await initData(database, DB.tableMenyHerning, LOCATION.menyHerning)

        await createTables(database, DB.tableMenyBagsaerd)
        await initData(database, DB.tableMenyBagsaerd, LOCATION.menyBagsaerd)

        await createTables(database, DB.tableCoworkingNoahs)
        await initData(database, DB.tableCoworkingNoahs, LOCATION.coworkingNoahs)
    });
}

async function createTables(database, tableName) {
    await database.exec(`
        create table ${tableName}
        (
            id            int primary key not null,
            location_no   int,
            location_name text,
            item_no       int,
            item_name     text,
            open_hour     int,
            open_min      int,
            close_hour    int,
            close_min     int
        );
    `, () => {
        console.log(`create table ${tableName} successfully!`)
    });
}

async function initData(database, tableName, location) {
    await database.exec(`
        insert into ${tableName}
        (id, location_no, location_name, item_no, item_name, open_hour, open_min, close_hour, close_min)
        values (1, ${location.no}, '${location.name}', 0, 'Waiting Time', -1, 10, -1, -1),
               (2, ${location.no}, '${location.name}', 1, 'Monday', 11, 30, 20, 30),
               (3, ${location.no}, '${location.name}', 2, 'Tuesday', 11, 30, 20, 30),
               (4, ${location.no}, '${location.name}', 3, 'Wednesday', 11, 30, 20, 30),
               (5, ${location.no}, '${location.name}', 4, 'Thursday', 11, 30, 20, 30),
               (6, ${location.no}, '${location.name}', 5, 'Friday', 11, 30, 20, 30),
               (7, ${location.no}, '${location.name}', 6, 'Saturday', 11, 30, 20, 30),
               (8, ${location.no}, '${location.name}', 7, 'Sunday', 11, 30, 20, 30);
    `, async () => {
        console.log(`init data ${tableName} successfully!`)
        await query(database, tableName);
    });
}

async function query(db, tableName) {
    await db.all(
        `select *
         from ${tableName}`, (err, rows) => {
            rows.forEach(row => {
                console.log(row.location_name + "\t" + row.item_name);
            });
        });
}