import React, { useState } from "react";

function AddSongForm({ onSave, onCancel }) {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [genre, setGenre] = useState("");
  const [audioFile, setAudioFile] = useState(null);
  const [lyricsText, setLyricsText] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim() || !audioFile) {
      alert("Укажи название песни и выбери MP3-файл");
      return;
    }

    const lyrics = lyricsText
      .split("\n")
      .filter((line) => line.trim() !== "")
      .map((line) => ({
        start: 0,
        end: 0,
        text: line.trim(),
      }));

    const newSong = {
      id: crypto.randomUUID(),
      title: title.trim(),
      artist: artist.trim() || "Неизвестный исполнитель",
      genre: genre.trim() || "Не указан",
      audio: audioFile,
      lyrics,
    };
    onSave(newSong);
  };
  return (
    <form onSubmit={handleSubmit}>
      <h2>Добавить песню</h2>
      <label htmlFor="">Название песни
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Название песни"
        />
      </label>
      <label htmlFor="">
        Исполнитель
        <input
          type="text"
          value={artist}
          onChange={(event) => setArtist(event.target.value)}
          placeholder="Имя исполнителя"
        />
      </label>
      <label htmlFor="">
        Жанр
        <input
          type="text"
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
          placeholder="Например, рок или поп"
        />
      </label>
      <label htmlFor="">
        MP3-файл
        <input
          type="file"
          accept="audio/mpeg,audio/mp3,.mp3"
          onChange={(event) => setAudioFile(event.target.files[0] || null)
          }
        />
      </label>
      <label htmlFor="">
        Текст песни
        <textarea
          value={lyricsText}
          onChange={(event) => setLyricsText(event.target.value)}
          placeholder="Вставь текст песни, каждую строку с новой строки"
          rows={8}
        />
      </label>
      <div>
        <button type="submit">Сохранить песню</button>
        <button type="button" onClick={onCancel}>Отмена</button>
      </div>
    </form>
  );
}
export default AddSongForm;