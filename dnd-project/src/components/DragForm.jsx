import { DndContext } from "@dnd-kit/core";
import DraggableField from "./DraggableField";
import DropField from "./DropField";
import { useState } from "react";

const ALL_FIELDS = [
  { id: "name", label: "Full Name", type: "text", icon: "👤" },
  { id: "email", label: "Email", type: "email", icon: "📧" },
  { id: "age", label: "Age", type: "number", icon: "🎂" },
  { id: "phone", label: "Phone", type: "text", icon: "📞" },
  { id: "address", label: "Address", type: "text", key: "address", icon: "🏠" },
  { id: "roll", label: "Roll No", type: "text", key: "roll", icon: "🔢" },
  {
    id: "course",
    label: "Course",
    type: "select",
    key: "course",
    icon: "📚",
    options: ["B.Tech", "BCA", "MCA", "MBA", "B.Sc"],
  },
  {
    id: "gender",
    label: "Gender",
    type: "radio",
    key: "gender",
    icon: "⚧",
    options: ["Male", "Female", "Other"],
  },
];

const DragForm = () => {
  const [fields, setFields] = useState([]);
  console.log(fields);
  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over) {
      return;
    }
    const selectedFields = ALL_FIELDS.find((field) => field.id == active.id);
    if (selectedFields) {
      setFields((prev) => [
       ...prev,
    {
      ...selectedFields,
      uniqueId: Date.now(),
    }
  ]);
}
  }
  return (
    <DndContext style={{ display: "flex" }} onDragEnd={handleDragEnd}>
      <div
        style={{
          display: "flex",
          gap: "100px",
        }}
      >
        <div>
          <h2>Fields</h2>

          {ALL_FIELDS.map((field) => (
            <DraggableField key={field.id} field={field} />
          ))}
        </div>

 <DropField>

{
fields.map((field) => (
    <div
      key={field.uniqueId}
      style={{
        marginBottom: "20px",
      }}
    >
      <label>{field.label}</label>

      <br />

      {field.type === "select" ? (
        <select>
          {field.options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : field.type === "radio" ? (
        field.options.map((option) => (
          <label
            key={option}
            style={{
              marginRight: "10px",
            }}
          >
            <input type="radio" name={field.id} />

            {option}
          </label>
        ))
      ) : (
        <input type={field.type} />
      )}
    </div>
  ))
}

</DropField>
      </div>
    </DndContext>
  );
};

export default DragForm;
