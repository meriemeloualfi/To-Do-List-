import React from "react";
import { Draggable } from "react-beautiful-dnd";

const Task = ({ task, index }) => {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <div
          className="task"
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <div className="task-content">
            <h4>{task.name}</h4>
            <small>Deadline: {task.deadline}</small>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default Task;
