const {GoogleSpreadsheet} = require('google-spreadsheet')
require('fs');
const {JWT} = require('google-auth-library')
const {
    COL_NAME,
    COL_INDEX,
    SHEET_INDEX
} = require('../config/NOAHS_CONFIG')

const CONFIG = {
    "EMAIL": "noahs-512@noahs-404511.iam.gserviceaccount.com",
    "PRIVATE_KEY": "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDxp0IdOx24Kc0s\nhaVkN4g0SLzRZF8Topt5cv2xWrE/9ZZ/SkS/OXL271IdhlaURW51q5Sadj7eh7qO\nP5FvzYOcuzvy/W4WndEe8AMnwlzeJSXzi987UsIkiRYC+16vVp+WvP4tSLfkV9L1\n8KYsi64S5rbeR+to2ULQfy2ilJP1tG7YDJldGnU5vhP1ZsitX5SLC+RX4UuCJA/s\nTsLezViYtmcwRSHpRUmTqT9jUBG3Xyazft9sO7rY14h0M5aCnCBFEhIWgN/heP+o\ncBYuRD17WJ9hCALZa79AmFaSWYK+SqQ6sTHvEBS0NOBM7FmkQH4YUCegF6vtfZTp\nuzXV6HdZAgMBAAECggEABeWaOirhYodYm6PGQbAOOZJl0ylDHbBL4XaSJMQNC73D\nNqd6Dn2JJef4pcJLthIMrD/r4CoPBjCjN4nrE2KdOdOi1p7jExe2TO438X4vdHdN\nGgiZgbHXDXuv5xI5wQcY3V2OyU2bOS4AdqJw96jP7mOlZj60iqo0lHBqDWvZQXdh\n0jcolLcjH7N1ExExF64bbdoyZlfXmbx2M01wKHbICJ/0hEx9LZj5i/VH8OTaX+d/\nAs7jQJm4Xt8ReVPpBGx1hW1EZyfKe9KwqI7cJxKwmHplhFSUnOuj3ng799rLk2sR\nthNnxKNfRgqPwScv36NdU5V2suTazsozy1LRS1SAYQKBgQD8BHKFMqUAu1WRi8n+\nZtxKmssReR2OH6zum57KncqP68Ec7vCgiZJ+knWciNc5JuIxuZdFpZty7XCKssXM\nc7jPv4qoaoBUxwda3jkzOkB+ge5PWxQDmtUTTyVuWae1VXOa6/xrpMTDZszwDje0\nzozAps9WaRu0WuiM3jjg0x8ZqQKBgQD1eOHx7hNa0+AU1ldAgujCSAjB0NbgtWoN\n3SGMnoEfnIMiRpyVNZL+uDwtIVaWQI0jWWfZ40ivO7rQtgrEharbXWyMI/KDuLr2\nBz10tlS3iz6xZIB40kHdlr/0A0RxNlAnBKcc9sCqrZj0QKLKj3iZExeuyAsuk0LH\nh9RaB5TeMQKBgDbwhUKyUrRBIptTHRrfs6Bz9Fb/z0ifcSSnOkuzcGhFndi/4ict\nNolvRkJ0tm6YInFyox6kxqmcR4+E/4fdpmlruT+T0BwrM1hE37ViOpMZoikcktVi\nWJcYBvHyi5QFZ+lbDrEsv1RVwdGHV++Lo7WP591PlqGPu+iRvVaNz9bZAoGAaaLC\nwSUuKRkixnTTCY0Mc4ciVZ30yrDnWd3+sRAJCzyEZjyy57ctcfaA1v8Qzwoqcrrn\n6SlZPyfaJjUg/x9yvoI+0zQpCix2MKg+9zn7zRzcNuTEMLpy49Qa+Pxq+Llh1ti2\nvc0mbozUVNB3/emuAVnpCCtIPJvc0hcO+Eto8hECgYEAkh8Fs6VV6icDGHlM0CJ/\nxLHKozxwYxqYe2QEwpf4ppAyHNN7qp73NyaSb40XRXelrBjbSnrJPDdlUr2lK8EN\no7lH7zh/+sfo0ItF1Tp78LJ7CQ2oCCuda4CkIG0hpLMC6N2I5tDSMZlc+1808NmN\nQEMRhOl9gHqKICwtdN6+fJQ=\n-----END PRIVATE KEY-----\n",
    "DOC_ID": "1iWFxSwi2h017poHbAWvTC0pFrXAQ51yiRcjmHU4h59o"
}

const serviceAccountAuth = new JWT({
    email: CONFIG.EMAIL,
    key: CONFIG.PRIVATE_KEY,
    scopes: [
        'https://www.googleapis.com/auth/spreadsheets',
    ],
});
const DOC_ID = CONFIG.DOC_ID

const getRows = async (sheetIndex) => {
    let doc

    try {
        doc = new GoogleSpreadsheet(DOC_ID, serviceAccountAuth);
        await doc.loadInfo()
        let sheet = doc.sheetsByIndex[sheetIndex]
        const rows = await sheet.getRows()

        let results = []
        for (let index = 0; index < rows.length; index++) {
            let dict = {}
            const row = rows[index]
            dict.location_name = row.get(COL_NAME.location_name)
            dict.item_name = row.get(COL_NAME.item_name)
            dict.open_hour = parseInt(row.get(COL_NAME.open_hour))
            dict.open_min = parseInt(row.get(COL_NAME.open_min))
            dict.close_hour = parseInt(row.get(COL_NAME.close_hour))
            dict.close_min = parseInt(row.get(COL_NAME.close_min))
            results.push(dict)
        }

        await doc.resetLocalCache();
        doc = null;

        return {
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
    } catch (e) {
        return {
            status: false,
            message: "Error getting data!"
        }
    } finally {
        if (doc) {
            try {
                await doc.resetLocalCache();
                doc = null;
            } catch (error) {
                console.error("Error unloading document:", error);
            }
        }
    }
}

const getRoskilde = async () => {
    return await getRows(SHEET_INDEX.Roskilde)
}

const getMenyHerning = async (email) => {
    return await getRows(SHEET_INDEX.MenyHerning)
}

const getMenyBagsaerd = async (email) => {
    return await getRows(SHEET_INDEX.MenyBagsaerd)
}

const getCoworkingNoahs = async (email) => {
    return await getRows(SHEET_INDEX.CoworkingNoahs)
}

const updateTimeSheet = async (data) => {
    let doc
    try {
        doc = new GoogleSpreadsheet(DOC_ID, serviceAccountAuth);
        await doc.loadInfo();
        const sheet = doc.sheetsByIndex[data.location_no - 1];
        await sheet.loadCells();

        const columnOffset = COL_INDEX.open_hour;
        const rowToUpdate = data.item_no + 1;
        const valuesToUpdate = [
            parseInt(data.open_hour),
            parseInt(data.open_min),
            parseInt(data.close_hour),
            parseInt(data.close_min)
        ];
        for (let i = 0; i < valuesToUpdate.length; i++) {
            const cellToUpdate = sheet.getCell(rowToUpdate, i + columnOffset);
            cellToUpdate.value = valuesToUpdate[i];
        }

        await sheet.saveUpdatedCells();
        await doc.resetLocalCache();
        doc = null;

        return {
            isUpdate: true,
            message: "Data updated successfully!"
        }
    } catch (error) {
        return {
            isUpdate: false,
            message: "Error updating data:", error
        }
    } finally {
        if (doc) {
            try {
                await doc.resetLocalCache();
                doc = null;
            } catch (error) {
                console.error("Error unloading document:", error);
            }
        }
    }
}

module.exports = {
    getRoskilde,
    getMenyHerning,
    getMenyBagsaerd,
    getCoworkingNoahs,
    updateTimeSheet
}