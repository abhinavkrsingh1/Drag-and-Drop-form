import { useDroppable } from "@dnd-kit/core";
function DropField({children}) {
  const { isOver, setNodeRef } = useDroppable({
    id: "drop-zone",
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        width: "500px",
        marginTop:"30px",
        minHeight: "400px",
        border: "2px dashed blue",
        padding: "20px",

        background: isOver ? "#ddd" : "white",
      }}
    >
      <h2>Drop here</h2>
      {children}
    </div>
  );
}


export default DropField;