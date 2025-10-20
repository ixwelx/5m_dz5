import React, { useState, useMemo, useCallback } from "react";
import { Button } from "antd";
import usersData from "../db/users.json";

const FilteredList = () => {
    const [users, setUsers] = useState(usersData);
    const [filter, setFilter] = useState("");

    console.log("ререндер FilteredList");

    const filteredUsers = useMemo(() => {
        return users.filter((user) =>
            user.name.toLowerCase().includes(filter.toLowerCase())
        );
    }, [users, filter]);

    const handleAddUser = useCallback(() => {
        setUsers((prev) => [
            ...prev,
            { id: prev.length + 1, name: `User${prev.length + 1}` },
        ]);
    }, []);

    return (
        <div style={{ padding: 15}}>
            <h3>Пользователи</h3>

            <input
                type="text"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                style={{ padding: 6, marginBottom: 10, width: "100%" }}
            />

            <Button type="primary" onClick={handleAddUser}>
                Добавить пользователя
            </Button>

            <ul style={{ marginTop: 12, listStyle: "none" }}>
                {filteredUsers.map((user) => (
                    <li key={user.id}>{user.name}</li>
                ))}
            </ul>
        </div>
    );
};

export default FilteredList;


