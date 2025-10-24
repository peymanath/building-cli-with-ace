import { HelpCommand, Kernel, ListLoader } from "@adonisjs/ace";
import BookmarkAdd from "../commands/bookmark-add.ts";
import BookmarkList from "../commands/bookmark-list.ts";

const kernel = Kernel.create();

kernel.addLoader(new ListLoader([BookmarkAdd, BookmarkList]));

// add global help flag
kernel.defineFlag("help", {
  type: "boolean",
  description: HelpCommand.description,
});

kernel.on("help", async (command, $kernel, parsed) => {
  console.log(parsed.args);
  parsed.args.unshift(command.commandName);
  console.log(parsed.args);

  const help = new HelpCommand($kernel, parsed, kernel.ui, kernel.prompt);
  await help.exec();
  return $kernel.shortcircuit();
});
await kernel.handle(process.argv.splice(2));
