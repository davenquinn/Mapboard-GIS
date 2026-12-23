export default (ctx: any) => ({
  title: ctx.data?.title,
  name: ctx.routeParams?.version,
});
