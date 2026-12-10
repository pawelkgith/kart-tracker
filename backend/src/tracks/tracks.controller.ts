import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { TracksService } from "./tracks.service.js";
import { CreateTrackDto } from "./dto/create-track.dto.js";
import { UpdateTrackDto } from "./dto/update-track.dto.js";
import { SessionsService } from "../sessions/sessions.service.js";
import { QueryTracksDto } from "./dto/query-tracks-dto.js";

@ApiTags("Tracks")
@Controller('tracks')
export class TracksController {
  constructor(
    private readonly tracksService: TracksService,
    private readonly sessionsService: SessionsService
  ) {}

  @Post()
  create(@Body() dto: CreateTrackDto) {
    return this.tracksService.create(dto);
  }

  @Get()
  findAll(@Query() query: QueryTracksDto) {
    return this.tracksService.findAll(query);
  }

  @Get(":id/sessions")
  findSessions(@Param("id", ParseIntPipe) id: number) {
    return this.sessionsService.findByTrack(id);
  }

  @Get(":id")
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.tracksService.findOne(id);
  }

  @Patch(":id")
  update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateTrackDto) {
    return this.tracksService.update(id, dto);
  }

  @Delete(":id")
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.tracksService.remove(id);
  }
}