export function EditorWindow() {
  return (
    <div className="hero__window" data-fx="grain-gradient" data-fx-seed="7" role="img" aria-label="vibing.nvimで、Neovimのバッファ上のAIに修正を依頼して差分を確認している画面">
      <div className="ly-piece editor" aria-hidden="true">
        <div className="editor__bar">
          <b>vibing.nvim</b>
          <span>chat.vibing</span>
        </div>
        <div className="editor__body">
          <p className="editor__head">## User</p>
          <p>ログイン失敗時のエラー表示を直して</p>
          <p className="editor__head">## Assistant</p>
          <p className="editor__tool">Read　src/auth/login.ts</p>
          <p className="editor__tool">Edit　src/auth/login.ts</p>
          <p>失敗の理由を画面に出すように直しました。</p>
          <p className="editor__head">### Modified Files</p>
          <p className="editor__file">src/auth/login.ts　<span>gd で差分を表示</span></p>
        </div>
      </div>
    </div>
  );
}
