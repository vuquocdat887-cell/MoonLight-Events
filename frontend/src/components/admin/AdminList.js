import { useData } from "../../cotex/HookContext";
import { Trash2, LockKeyhole, LockKeyholeOpen, SquarePen } from "lucide-react";
import useAdmin from "../../hook/useAdmin";

export default function AdminList({ form, value, openModal, columns }) {
  const { Block, Delete } = useAdmin();
  console.log(value);
  return (
    <>
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.th}>{col.th}</th>
            ))}
            <th>Quản lý</th>
          </tr>
        </thead>

        <tbody>
          {value?.map((v) => (
            <tr key={v.id}>
              {columns.map((c) => (
                <td key={c.th}>{c.td(v)}</td>
              ))}
              <td>
                <div className="table-actions">
                  <button onClick={() => openModal(v)}>
                    <SquarePen />
                  </button>

                  {form.page === "user" && (
                    <button onClick={() => Block(v, form)}>
                      {v.status === "block" ? (
                        <LockKeyhole />
                      ) : (
                        <LockKeyholeOpen />
                      )}
                    </button>
                  )}

                  <button onClick={() => Delete(v, form)}>
                    <Trash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
