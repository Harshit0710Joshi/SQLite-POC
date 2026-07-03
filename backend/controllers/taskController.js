const pool = require("../config/database");

/*
==================================
GET ALL TASKS
==================================
*/

exports.getTasks = async (req, res) => {

    try {

        const since =
            req.query.since;

        let query =
            "SELECT * FROM tasks";

        let values = [];

        if (since) {

            query +=
                " WHERE updated_at > $1";

            values.push(since);

        }

        query +=
            " ORDER BY updated_at ASC";

        const result =
            await pool.query(
                query,
                values
            );

        res.json(
            result.rows
        );

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};
/*
==================================
SYNC
==================================
*/


exports.syncTasks = async (req, res) => {

    const operations = req.body;

    try {

        for (const op of operations) {

            if (op.operation === "CREATE") {

    await pool.query(
        `
        INSERT INTO tasks
        (
            id,
            title,
            status,
            sync_status,
            version,
            created_at,
            updated_at,
            is_deleted
        )
        VALUES
        (
            $1,$2,$3,$4,$5,$6,$7,$8
        )
        ON CONFLICT(id)
        DO NOTHING
        `,
        [
            op.record_id,
            op.payload.title,
            "PENDING",
            "SYNCED",
            op.payload.version,
            op.payload.updated_at,
            op.payload.updated_at,
            false
        ]
    );

}

          if (op.operation === "UPDATE") {

    await pool.query(
        `
        UPDATE tasks
        SET
            title=$1,
            version=$2,
            updated_at=$3,
            is_deleted=$4
        WHERE id=$5
        `,
        [
            op.payload.title,
            op.payload.version,
            op.payload.updated_at,
            op.payload.is_deleted,
            op.record_id
        ]
    );

}

        if (op.operation === "DELETE") {

    await pool.query(
        `
        UPDATE tasks
        SET
            is_deleted=true,
            updated_at=$1
        WHERE id=$2
        `,
        [
            new Date(),
            op.record_id
        ]
    );

}

        }

        res.json({
            success: true,
            synced: operations.length
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            error: error.message
        });

    }

};

exports.clearServer = async (req, res) => {

    try {

        await pool.query(
            `
            DELETE FROM tasks
            `
        );

        res.json({
            success: true,
            message: "Server Cleared"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            error: error.message
        });

    }

};