import { args, BaseCommand } from "@adonisjs/ace";
import Configstore from "configstore";

export interface IBookmarkList {
  title: string;
  url: string;
}

export default class BookmarkAdd extends BaseCommand {
  static commandName: string = "add";
  static description: string = "Add a new bookmark";

  //#region Args
  @args.string({
    description: "Bookmark title",
    required: true,
    parse: (i) => i + " Pimi",
  })
  declare title: string;

  @args.string({ description: "Bookmark URL", required: false })
  declare url: string;
  //#endregion

  async interact() {
    if (!this.url) {
      this.url = await this.prompt.ask("Enter the URL ypu want to bookmark", {
        validate: (value) => !!value,
      });
    }
    if (!this.title) {
      this.title = await this.prompt.ask("Give this URL a memorable title", {
        validate: (value) => !!value,
      });
    }
  }

  #validateURL(value: string): string | undefined {
    try {
      return new URL(value).toString();
    } catch {
      this.logger.error(
        "Make sure the provided URL is valid and must start with http(s)"
      );
    }
  }

  async run() {
    await this.interact();

    if (!!this.url && !!this.title) {
      const validUrl = this.#validateURL(this.url);

      if (!!validUrl) {
        const store = new Configstore("bookmark-app", { list: [] });

        let list = store.get<IBookmarkList[]>("list");

        if (Array.isArray(list)) {
          list.push({ title: this.title, url: this.url });
        } else {
          list = [{ title: this.title, url: this.url }];
        }

        store.set("list", list);
        this.logger.action("Bookmark saved").succeeded();
      }
    }
  }
}
