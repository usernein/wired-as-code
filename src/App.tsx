import "./App.css";

import { createTheme, MantineProvider } from "@mantine/core";
import Editor, { useMonaco } from "@monaco-editor/react";
import { useEffect } from "react";

const theme = createTheme({
  /** Put your mantine theme override here */
});

function App() {
  const monaco = useMonaco();

  useEffect(() => {
    if (monaco) {
      console.log("here is the monaco instance:", monaco);
    }
  }, [monaco]);

  return (
    <MantineProvider theme={theme}>
      <Editor
        height="90vh"
        theme="vs-dark"
        defaultLanguage="javascript"
        defaultValue="// some comment"
      />
    </MantineProvider>
  );
}

export default App;
