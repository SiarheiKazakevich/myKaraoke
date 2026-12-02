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
    <div className="add-song-overlay">
      <form className="add-song-form" onSubmit={handleSubmit}>
        <h2 className="add-song-title">Добавить песню</h2>
        <label className="add-song-label" htmlFor="song-title">Название песни</label>
        <input
          className="add-song-input"
          id="song-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Название песни"
        />

        <label className="add-song-label" htmlFor="song-artist">
          Исполнитель
        </label>
        <input
          className="add-song-input"
          id="song-artist"
          type="text"
          value={artist}
          onChange={(event) => setArtist(event.target.value)}
          placeholder="Имя исполнителя"
        />

        <label className="add-song-label" htmlFor="song-genre">
          Жанр
        </label>
        <input
          className="add-song-input"
          id="song-genre"
          type="text"
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
          placeholder="Например, рок или поп"
        />

        <label className="add-song-label" htmlFor="song-audio">
          MP3-файл
        </label>
        <div className="add-song-file-wrapper">
          <input
            className="add-song-file"
            id="song-audio"
            type="file"
            accept="audio/mpeg,audio/mp3,.mp3"
            onChange={(event) => setAudioFile(event.target.files[0] || null)
            }
          />

          {audioFile && (
            <p className="add-song-file-name">
              Выбран файл: {audioFile.name}
            </p>
          )}
        </div>


        <label className="add-song-label" htmlFor="song-lyrics">
          Текст песни
        </label>
        <textarea
          className="add-song-textarea"
          id="song-lyrics"
          value={lyricsText}
          onChange={(event) => setLyricsText(event.target.value)}
          placeholder="Вставь текст песни, каждую строку с новой строки"
          rows={8}
        />

        <div className="add-song-buttons">
          <button
            className="add-song-save"
            type="submit">Сохранить песню</button>
          <button
            className="add-song-cancel"
            type="button" onClick={onCancel}>Отмена</button>
        </div>
      </form>
    </div>
  );
}
export default AddSongForm;