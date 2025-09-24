import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Toaster, toast } from 'react-hot-toast';


const DisplayData = () => {
    const [getUserData, setGetUserData] = useState([]);
    const tHeading = ['Name', 'Email', 'Mobile', 'Remove']

    // DATA GET METHOD
    useEffect(() => {
        fetch("https://6859448d138a18086dfdc4df.mockapi.io/form/form", {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        }).then((res) => res.json())
            .then((data) => setGetUserData(data));
    }, []);

    // DATA DELETE METHOD
    const handleDelete = (id) => {
        const confirmDelete = window.confirm("Are you ready to delete");
        if (!confirmDelete) {
            toast.error("Delete Cancelled");
            return;
        }

        fetch(`https://6859448d138a18086dfdc4df.mockapi.io/form/form/${id}`, {
            method: "DELETE",
        })
            .then((res) => res.json())
            .then(() => {
                setGetUserData((prev) => prev.filter((user) => user.id !== id));
                toast.success("Data successfully deleted!");
            })
            .catch(() => {
                toast.error("Delete failed. Try again.");
            });
    };

    const navigate = useNavigate();

    return (
        <div className="container">
            <Toaster position="top-center" reverseOrder={false} />
            <h2>User List</h2>
            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            {tHeading.map((curElem) => {
                                return <th>{curElem}</th>
                            })}
                        </tr>
                    </thead>
                    <tbody>
                        {getUserData.map((user) => (
                            <tr key={user.id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.mobile}</td>
                                <td>
                                    <button onClick={() => handleDelete(user.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="page-parent">
                    <div>
                        <button onClick={() => navigate("/")}>⬅ Back</button>
                    </div>

                    <div>
                        <div class="pagination">
                            <a href="#" class="prev">« Prev</a>
                            <a href="#" class="active">1</a>
                            <a href="#">2</a>
                            <a href="#">3</a>
                            <a href="#">4</a>
                            <a href="#" class="next">Next »</a>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default DisplayData;
