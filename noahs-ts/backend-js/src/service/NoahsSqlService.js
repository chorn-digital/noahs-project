const sqlite3 = require('sqlite3');
const {DB, LOCATION} = require('../config/NOAHS_CONFIG')

async function queryRoskilde() {
    try {
        let db = await new sqlite3.Database(DB.dbName, sqlite3.OPEN_READWRITE)
        return await query(db, DB.tableRoskilde);
    } catch (e) {
        return {
            status: false,
            message: "Error getting data!"
        }
    }
}

async function queryMenyHerning() {
    try {
        let db = await new sqlite3.Database(DB.dbName, sqlite3.OPEN_READWRITE)
        return await query(db, DB.tableMenyHerning);
    } catch (e) {
        return {
            status: false,
            message: "Error getting data!"
        }
    }
}

async function queryMenyBagsaerd() {
    try {
        let db = await new sqlite3.Database(DB.dbName, sqlite3.OPEN_READWRITE)
        return await query(db, DB.tableMenyBagsaerd);
    } catch (e) {
        return {
            status: false,
            message: "Error getting data!"
        }
    }
}

async function queryCoworkingNoahs() {
    try {
        let db = await new sqlite3.Database(DB.dbName, sqlite3.OPEN_READWRITE)
        return await query(db, DB.tableCoworkingNoahs);
    } catch (e) {
        return {
            status: false,
            message: "Error getting data!"
        }
    }
}

async function query(db, tableName) {
    const sql = `select *
                 from ${tableName}`

    return await new Promise((resolve, reject) => {
        db.all(sql, [], (err, rows) => {
            let results = []

            rows.forEach(row => {
                let dict = {}
                dict.location_name = row.location_name
                dict.item_name = row.item_name
                dict.open_hour = row.open_hour
                dict.open_min = row.open_min
                dict.close_hour = row.close_hour
                dict.close_min = row.close_min
                results.push(dict)
            });

            if (err) {
                reject({
                    status: false,
                    message: "Error getting data!"
                })
            }

            resolve(
                {
                    status: true,
                    waitingTime: results[0],
                    mon: results[1],
                    tue: results[2],
                    wed: results[3],
                    thu: results[4],
                    fri: results[5],
                    sat: results[6],
                    sun: results[7],
                }
            )
        })
    })
}

const updateTime = async (data) => {
    try {
        let db = await new sqlite3.Database(DB.dbName, sqlite3.OPEN_READWRITE)
        switch (data.location_no) {
            case LOCATION.roskilde.no:
                await updateData(db, DB.tableRoskilde, data)
                break
            case LOCATION.menyHerning.no:
                await updateData(db, DB.tableMenyHerning, data)
                break
            case LOCATION.menyBagsaerd.no:
                await updateData(db, DB.tableMenyBagsaerd, data)
                break
            case LOCATION.coworkingNoahs.no:
                await updateData(db, DB.tableCoworkingNoahs, data)
                break
        }

        return {
            status: true,
            message: "Updated data successfully!"
        }
    } catch (e) {
        return {
            status: false,
            message: "Error getting data!"
        }
    }
}

async function updateData(database, tableName, data) {
    await database.exec(`
        update ${tableName}
        set open_hour=${data.open_hour},
            open_min=${data.open_min},
            close_hour=${data.close_hour},
            close_min=${data.close_min}
        where item_no = ${data.item_no};
    `, () => {
        // console.log(`Update data successfully!`)
    });
}

module.exports = {
    queryRoskilde,
    queryMenyHerning,
    queryMenyBagsaerd,
    queryCoworkingNoahs,
    updateTime
}