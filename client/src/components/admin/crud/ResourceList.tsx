import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus } from "lucide-react";
import useApi from "../../../hooks/useApi";
import { api } from "../../../services/api";
import type { Paginated, Row } from "../../../types/models";
import { cn, stripTags } from "../../../utils/helpers";
import PageHeader from "../PageHeader";
import Pagination from "../Pagination";
import SearchInput from "../SearchInput";
import { ButtonLink, Card, LoadingBlock, type Flash } from "../ui";
import ResourceTable from "./ResourceTable";
import type { ResourceConfig } from "./resource";

export default function ResourceList({ config }: { config: ResourceConfig }) {
  const { resource, title, singular, icon: Icon, searchable = true } = config;
  const path = `/admin/${resource}`;
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Number(params.get("page")) || 1);
  const search = searchable ? (params.get("search") ?? "") : "";
  const query = new URLSearchParams({ page: String(page) });
  if (search.trim()) query.set("search", search.trim());

  const { data, error, loading, reload } = useApi<Paginated<Row>>(
    `${path}?${query}`,
  );
  const [flash, setFlash] = useState<Flash>();
  const [deleting, setDeleting] = useState<number | null>(null);

  function changePage(next: number) {
    const nextParams = new URLSearchParams(params);
    nextParams.set("page", String(next));
    setParams(nextParams);
  }

  function changeSearch(value: string) {
    const nextParams = new URLSearchParams(params);
    nextParams.delete("page");
    if (value) nextParams.set("search", value);
    else nextParams.delete("search");
    setParams(nextParams, { replace: true });
  }

  async function remove(row: Row) {
    const name =
      row.heading ??
      row.name ??
      row.category_name ??
      row.page_name ??
      `#${row.id}`;
    if (!window.confirm(`Delete “${stripTags(name)}”? This can’t be undone.`))
      return;
    setDeleting(row.id);
    try {
      const res = await api.delete<{ message: string }>(`${path}/${row.id}`);
      setFlash({ type: "success", message: res.message });
      if (data?.data.length === 1 && page > 1) changePage(page - 1);
      else reload();
    } catch (err) {
      setFlash({ type: "error", message: (err as Error).message });
    } finally {
      setDeleting(null);
    }
  }

  const addLabel = (
    <>
      <Plus aria-hidden className="size-4" /> Add {singular.toLowerCase()}
    </>
  );
  const actions = (
    <>
      {searchable && (
        <SearchInput
          label={`Search ${title.toLowerCase()}`}
          value={search}
          onSearch={changeSearch}
        />
      )}
      <ButtonLink to={`${path}/new`}>{addLabel}</ButtonLink>
    </>
  );

  return (
    <>
      <PageHeader title={title} flash={flash} actions={actions} />
      <Card className="overflow-hidden">
        {loading && !data ? (
          <LoadingBlock />
        ) : error ? (
          <p className="p-6 text-sm text-red-600">{error.message}</p>
        ) : !data?.data.length ? (
          <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
            <Icon aria-hidden className="size-8 text-slate-300" />
            <p role="status" className="text-sm text-slate-500">
              {search.trim()
                ? "No results found. Try a different search."
                : `No ${title.toLowerCase()} yet. Add the first one.`}
            </p>
            {!search.trim() && (
              <ButtonLink to={`${path}/new`} variant="secondary">
                {addLabel}
              </ButtonLink>
            )}
          </div>
        ) : (
          <div
            className={cn("relative overflow-x-auto", loading && "opacity-60")}
          >
            <ResourceTable
              config={config}
              rows={data.data}
              offset={(data.page - 1) * data.perPage}
              deleting={deleting}
              onDelete={remove}
            />
          </div>
        )}
        {data && data.total > 0 && (
          <Pagination
            page={data.page}
            lastPage={data.lastPage}
            total={data.total}
            perPage={data.perPage}
            onChange={changePage}
          />
        )}
      </Card>
    </>
  );
}
