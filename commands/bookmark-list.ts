import Configstore from "configstore";
import { BaseCommand, args } from "@adonisjs/ace";
import { IBookmarkList } from "./bookmark-add.ts";

export default class BookmarkList extends BaseCommand {
  static commandName = "view";
  static description = "View bookmarks list";

  async run() {
    const store = new Configstore("bookmark-app", { list: [] });
    let list = store.get<IBookmarkList[]>("list");
    if (!Array.isArray(list)) {
      list = [];
    }

    if (!list.length) {
      this.logger.info(
        'There are no bookmarks to list. You may want to create one using "add" command'
      );
      return;
    }

    const table = this.ui.table();
    table.head(["Bookmark URL", "Title"]);
    table.fluidColumnIndex(0);

    list.forEach((item) => {
      table.row([
        this.colors.magenta().underline(item.url),
        this.colors.bgGreen().white(item.title),
      ]);
    });

    table.render();
  }
}
