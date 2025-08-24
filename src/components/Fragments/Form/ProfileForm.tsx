import { useAuth } from "../../../contexts/AuthContext";
import { retrieveCurrentUser, updateCurrentUser } from "../../../services/user";
import Button from "../../Elements/Button";
import Input from "../../Elements/Input";
import Paragraph from "../../Elements/Paragraph";
import { useEffect, useState } from "react";

export default function ProfileForm() {
  const { isLoggedIn } = useAuth();
  const [id, setId] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoggedIn) return;
    setLoading(true);
    retrieveCurrentUser()
      .then(user => {
        if (user) {
          setId(user.id);
          setUsername(user.username);
          setPassword(user.password);
        }
      })
      .catch(() => setError("Gagal memuat data pengguna"))
      .finally(() => setLoading(false));
  }, [isLoggedIn]);

  if (!isLoggedIn) return null;
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  async function handleSave(event?: React.FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const confirmSave = window.confirm(`Anda yakin ingin menyimpan perubahan?`);
    if (confirmSave) {
      await updateCurrentUser({ id, username, password });
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className="space-y-4 lg:space-y-6"
    >
      <div className="flex gap-4 items-center">
        <img
          src="/images/avatar-lg.png"
          alt="Avatar"
          className="h-full max-h-20 lg:max-h-32 w-fit"
        />
        <div className="text-center space-y-1 lg:space-y-2">
          <Button
            variant="primaryTransparent"
            boxSize="sm"
            width="fit"
            className="lg:px-5.5 text-main__primary-100 text-xs lg:text-sm"
            type="button"
          >
            Ubah Foto
          </Button>
          <Paragraph>Max 2MB</Paragraph>
        </div>
      </div>
      <Input
        label="Username"
        id="username"
        name="username"
        type="text"
        value={username}
        onChange={e => setUsername(e.target.value)}
        placeholder="Ubah username"
        boxSize="lg"
        autoComplete="username"
        variant="secondary"
      />
      <Input
        label="Password"
        id="password"
        name="password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        placeholder="Ubah kata sandi"
        boxSize="lg"
        autoComplete="current-password"
        variant="secondary"
      />
      <Button
        type="submit"
        variant="primary"
        boxSize="md"
        width="fit"
        className="px-3 lg:px-5.5 text-xs lg:text-base"
      >
        Simpan
      </Button>
    </form>
  )
}
