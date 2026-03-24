import { useQuery } from "@tanstack/react-query"
import { usersApi } from "./api/client"
import type { User } from "@/shared/types/user"

export default function App() {
  const { data } = useQuery<User[]>({ queryKey: ["users"], queryFn: usersApi.list })
  return (
    <>
      {(data ?? []).map((user: User) => {
        return (
          <div key={user.id}>
            <p>Name: {user.name ?? "-"}</p>
            <p>Age: {user.age ?? "-"}</p>
            <p>Nationality: {user.nationality ?? "-"}</p>
            <p>Phone Number: {user.phone_number ?? "-"}</p>
          </div>
        )
      })
      }
    </>
  )
}