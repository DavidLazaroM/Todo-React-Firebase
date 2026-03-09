import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import { isEmpty } from "lodash";
import firebase from "../../utils/firebase";
import "firebase/firestore";
import { ReactComponent as Send } from "../../assets/send.svg";
import "./AddTask.scss";

const db = firebase.firestore();

export default function AddTask(props) {
  const { setRelodTasks } = props;
  const [task, setTask] = useState("");

  const onSumit = (e) => {
    e.preventDefault();

    console.log("submit");
    console.log(task);

    if (!isEmpty(task)) {
      db.collection("tasks")
        .add({
          name: task,
          completed: false,
        })
        .then(() => {
          console.log("Tarea añadida");
          setTask("");
          setRelodTasks(true);
        });
    }
  };

  return (
    <Form onSubmit={onSumit} className="add-task">
      <input
        type="text"
        placeholder="Nueva tarea..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <Button type="submit">
        <Send />
      </Button>
    </Form>
  );
}
