#!/usr/bin/env ruby

require "yaml"
require "pathname"

root = Pathname(__dir__).join("..", "publication-input")
required = %w[id title authors publisher date date_precision type preview]
errors = []
records = Dir[root.join("*").to_s].flat_map do |year_dir|
  next [] unless File.directory?(year_dir)
  Dir[File.join(year_dir, "*", "record.yaml")]
end

records.each do |path|
  folder = Pathname(path).dirname
  data = YAML.load_file(path) || {}
  required.each { |key| errors << "#{path}: missing #{key}" if data[key].nil? || data[key].to_s.empty? }
  errors << "#{path}: authors must be a list" unless data["authors"].is_a?(Array) && data["authors"].any?
  preview = data["preview"] && folder.join(data["preview"])
  errors << "#{path}: preview not found at #{preview}" if preview && !preview.file?
  errors << "#{path}: invalid date_precision" unless %w[day month year].include?(data["date_precision"])
  errors << "#{path}: invalid type" unless %w[paper book chapter].include?(data["type"])
end

if errors.empty?
  puts "Publication intake OK: #{records.length} record(s) checked."
  exit 0
end

warn errors.join("\n")
exit 1
