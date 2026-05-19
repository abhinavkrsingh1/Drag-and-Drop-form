import {useDraggable} from "@dnd-kit/core";
function DraggableField({ field }) {
  const { attributes, listeners, setNodeRef } = useDraggable({
    id: field.id,
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={{
        border: "1px solid black",
        width: "300px",
        background: "gray",
        padding: "10px",
        marginBottom: "10px",
        cursor: "grab",
      }}
    >
      {field.icon} {field.label}
    </div>
  );
}

export default DraggableField;
